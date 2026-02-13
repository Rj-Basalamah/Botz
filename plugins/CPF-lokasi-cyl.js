import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const dbPath = path.resolve(__dirname, "../database/db.cyl.json")

let handler = async (m, { text, conn }) => {

    if (!text)
        return m.replycpf("Format:\n.lokasi <nama lokasi>")

    const db = JSON.parse(fs.readFileSync(dbPath))

    const keyword = text.toLowerCase()

    const result = db.filter(row =>
        row.LOKASI?.toLowerCase().includes(keyword)
    )

    if (!result.length)
        return m.replycpf("❌ Lokasi tidak ditemukan")

    // ===============================
    // JIKA HASIL LEBIH DARI SATU
    // ===============================
    if (result.length > 1) {

        const rows = result.map(row => ({
            title: `(${row.NO}).  `+row["NAMA CYLINDER"] || "-",
            description: `Lokasi: ${row.LOKASI  || "-"}`+ `\nJumlah : ${row.JML  || "-"}`,
            rowId: `.cyl ${row["NAMA CYLINDER"]}`
        }))

        return conn.sendMessage(m.chat, {
            text: `📍 Ditemukan ${result.length} cylinder di lokasi *${text}*`,
            footer: "Pilih salah satu cylinder",
            title: "LIST CYLINDER",
            buttonText: "Pilih Cylinder",
            sections: [{
                title: "Daftar Cylinder",
                rows
            }]
        }, { quoted: global.msg_cpf})
    }

    // ===============================
    // JIKA HASIL CUMA SATU
    // ===============================
    const row = result[0]

    let teks = `📍 CYLINDER DITEMUKAN\n\n`
    teks += `Nama : ${row["NAMA CYLINDER"] || "-"}\n`
    teks += `Lokasi : ${row.LOKASI || "-"}\n`

    // tampilkan plant code yg ada isinya saja
    for (let i = 1; i <= 5; i++) {
        const code = row[`PLANT CODE ${i}`]
        if (code) {
            teks += `Plant Code ${i} : ${code}\n`
        }
    }

    return m.replycpf(teks)
}

handler.help = ["lokasi <nama lokasi>"]
handler.tags = ["cylinder"]
handler.command = /^lokasi$/i
handler.usercpf = true
export default handler