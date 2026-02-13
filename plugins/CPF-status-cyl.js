import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const dbPath = path.resolve(__dirname, "../database/db.cyl.json")

let handler = async (m, { conn, text }) => {

    if (!text)
        return m.replycpf("Format:\n.status <nama cylinder>")

    const db = JSON.parse(fs.readFileSync(dbPath))

    // =========================
    // SEARCH MENGGUNAKAN INCLUDES
    // =========================
    const results = db.filter(r =>
        r["NAMA CYLINDER"]?.toLowerCase()
            .includes(text.toLowerCase())
    )

    if (!results.length)
        return m.replycpf("Cylinder tidak ditemukan")

    // =========================
    // JIKA LEBIH DARI SATU → LIST
    // =========================
    if (results.length > 1) {

        const rows = results.map(r => ({
            title: r["NAMA CYLINDER"],
            description: "Cek status cylinder",
            rowId: `.statuscyl ${r["NAMA CYLINDER"]}`
        }))

        return conn.sendMessage(m.chat, {
            text: "Ditemukan beberapa cylinder",
            footer: "Cylinder System",
            title: "Pilih Cylinder",
            buttonText: "Pilih",
            sections: [{
                title: "List Cylinder",
                rows
            }]
        }, { quoted: global.msg_cpf})
    }

    // =========================
    // JIKA CUMA SATU → LANGSUNG STATUS
    // =========================
    const row = results[0]

    const LIMIT = 800000
    let teks = `📊 STATUS CYLINDER\n\nNama : ${row["NAMA CYLINDER"]}\n\n`

    Object.keys(row.colors || {}).forEach(key => {
        const c = row.colors[key]
        if (!c?.WARNA) return

        const total = Number(c["TOTAL RUN"] || 0)
        let status = "🟢 Aman"

        if (total >= LIMIT) status = "🔴 OVER LIMIT"
        else if (total >= LIMIT * 0.9) status = "🟡 Mendekati Limit"

        teks += `Unit ${key} (${c.WARNA})
Total Run : ${total}
Status : ${status}

`
    })

    m.replycpf(teks)
}

handler.help = [
    "statuscyl <nama cylinder>"
]

handler.tags = [
    "database",
    "cylinder"
]

handler.command = /^statuscyl$/i

export default handler