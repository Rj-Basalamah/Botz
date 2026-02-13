import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const dbPath = path.resolve(__dirname, "../database/db.cyl.json")

let handler = async (m, { text, conn }) => {

    if (!text)
        return m.replycpf("Format:\n.circum <angka>\n\nContoh:\n.circum 500")

    const db = JSON.parse(fs.readFileSync(dbPath))

    const inputCircum = Number(text)

    if (isNaN(inputCircum))
        return m.replycpf("❌ Circum harus berupa angka")

    const result = db.filter(row =>
        Number(row.CIRCUM) === inputCircum
    )

    if (!result.length)
        return m.replycpf(`❌ Cylinder dengan CIRCUM ${inputCircum} tidak ditemukan`)

    // ===============================
    // JIKA LEBIH DARI SATU
    // ===============================
    if (result.length > 1) {

        const rows = result.map(r => ({
            title: `${r["NAMA CYLINDER"] || "-"} (${r.LEBAR || "-"} x ${r.CIRCUM || "-"})`,
            description: `Lokasi: ${r.LOKASI || "-"}\nKeterangan: ${r.KETERANGAN || "-"}`,
            rowId: `.cyl ${r["NAMA CYLINDER"]}`
        }))

        return conn.sendMessage(m.chat, {
            text: `📏 Ditemukan ${result.length} cylinder dengan CIRCUM ${inputCircum}`,
            footer: "Cylinder Management System",
            title: "HASIL PENCARIAN",
            buttonText: "Pilih Cylinder",
            sections: [{
                title: "Daftar Cylinder",
                rows
            }]
        }, { quoted: m })
    }

    // ===============================
    // JIKA CUMA SATU
    // ===============================
    const row = result[0]

    let teks = `📏 CYLINDER DITEMUKAN\n\n`
    teks += `Nama : ${row["NAMA CYLINDER"] || "-"}\n`
    teks += `Lokasi : ${row.LOKASI || "-"}\n`
    teks += `Circum : ${row.CIRCUM || "-"}\n`
    teks += `Lebar : ${row.LEBAR || "-"}\n`
    teks += `UP : ${row.UP || "-"}\n`
    teks += `Tinggi : ${row.TINGGI || "-"}\n`
    teks += `Pitch : ${row.PITCH || "-"}\n`
    teks += `Panjang : ${row.PANJANG || "-"}\n`
    teks += `Jml : ${row.JML || "-"}\n`
    teks += `Keterangan : ${row.KETERANGAN || "-"}\n`

    return m.replycpf(teks)
}

handler.help = ["circum <angka>"]
handler.tags = ["cylinder"]
handler.command = /^circum$/i
handler.usercpf = true

export default handler