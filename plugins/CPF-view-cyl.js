import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const dbPath = path.resolve(__dirname, "../database/db.cyl.json")

// ================= LEVENSHTEIN =================
function levenshtein(a, b) {
    const matrix = []
    for (let i = 0; i <= b.length; i++) matrix[i] = [i]
    for (let j = 0; j <= a.length; j++) matrix[0][j] = j

    for (let i = 1; i <= b.length; i++) {
        for (let j = 1; j <= a.length; j++) {
            matrix[i][j] =
                b.charAt(i - 1) === a.charAt(j - 1)
                    ? matrix[i - 1][j - 1]
                    : Math.min(
                          matrix[i - 1][j - 1] + 1,
                          matrix[i][j - 1] + 1,
                          matrix[i - 1][j] + 1
                      )
        }
    }
    return matrix[b.length][a.length]
}

let handler = async (m, { conn, text }) => {

    if (!text) return m.replycpf("Masukkan nama cylinder / plant code")

    if (!fs.existsSync(dbPath))
        return m.reply("Database tidak ditemukan. Lakukan sync terlebih dahulu.")

    const db = JSON.parse(fs.readFileSync(dbPath))
    const keyword = text.toLowerCase()

    // ================= EXACT SEARCH =================
    let results = db.filter(row => {
        const nama = (row["NAMA CYLINDER"] || "").toLowerCase()
        const plants = [
            row["PLANT CODE 1"],
            row["PLANT CODE 2"],
            row["PLANT CODE 3"],
            row["PLANT CODE 4"],
            row["PLANT CODE 5"]
        ].join(" ").toLowerCase()

        return nama.includes(keyword) || plants.includes(keyword)
    })

    // ================= JIKA TIDAK DITEMUKAN =================
    if (!results.length) {

        let suggestions = db
            .map(row => {
                const nama = row["NAMA CYLINDER"] || ""
                return {
                    nama,
                    score: levenshtein(nama.toLowerCase(), keyword)
                }
            })
            .sort((a, b) => a.score - b.score)
            .slice(0, 5)

        let teks = "❌ Cylinder tidak ditemukan.\n\nMungkin maksud anda:\n\n"

        suggestions.forEach(s => {
            teks += `• ${s.nama}\n`
        })

        return m.replycpf(teks)
    }

    // ================= JIKA LEBIH DARI SATU =================
    if (results.length > 1) {

        const sections = [{
            title: "Pilih Cylinder",
            rows: results.slice(0, 15).map(row => ({
                title: row["NAMA CYLINDER"],
                description: row.LOKASI  + " No. " + row.NO || "",
                rowId: `.cyl ${row["NAMA CYLINDER"]}`
            }))
        }]

        return conn.sendMessage(m.chat, {
            text: `Ditemukan ${results.length} cylinder.\nSilakan pilih salah satu:`,
            footer: "Cylinder Database",
            title: "List Cylinder",
            buttonText: "Pilih",
            sections
        }, { quoted: global.msg_cpf})
    }

    // ================= JIKA HANYA SATU =================
    const row = results[0]
    return sendCylinderDetail(conn, m, row)
}

handler.command = /^cyl$/i
handler.tags = ["database","cylinder"]
handler.help = ["cyl <nama/plantcode>"]
handler.usercpf = true
export default handler

// ================= FUNCTION DETAIL =================
async function sendCylinderDetail(conn, m, row) {

    let plantText = [
        row["PLANT CODE 1"],
        row["PLANT CODE 2"],
        row["PLANT CODE 3"],
        row["PLANT CODE 4"],
        row["PLANT CODE 5"]
    ].filter(v => v).join("\n")

    let teks = `📌 *DATA CYLINDER*

📍 Lokasi : ${row.LOKASI}
🔢 No : ${row.NO}

🏭 Plant Code :
${plantText || "-"}

🧾 Nama : ${row["NAMA CYLINDER"]}
📏 Lebar : ${row.LEBAR}
⬆ UP : ${row.UP}
📐 Tinggi : ${row.TINGGI}
📊 Pitch : ${row.PITCH}
🔄 Circum : ${row.CIRCUM}
📏 Panjang : ${row.PANJANG}
📦 Jml : ${row.JML}
📝 Ket : ${row.KETERANGAN}
🎨 Warna : ${row.WARNA}
`

    const colors = row.colors || {}
    let rowsList = []

    Object.keys(colors).forEach(key => {
        const c = colors[key]
        if (c.WARNA) {
            rowsList.push({
                title: c.WARNA,
                description: `Lihat detail ${c.WARNA}`,
                rowId: `.detailcyl ${row["NAMA CYLINDER"]}|${key}`
            })
        }
    })

    if (!rowsList.length)
        return m.replycpf(teks + "\nTidak ada data warna")

    return conn.sendMessage(m.chat, {
        text: teks,
        footer: "Pilih warna untuk detail",
        title: "Detail Warna",
        buttonText: "Pilih Warna",
        sections: [{
            title: "Daftar Warna",
            rows: rowsList
        }]
    }, { quoted: global.msg_cpf})
}