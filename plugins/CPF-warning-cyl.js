import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const dbPath = path.resolve(__dirname, "../database/db.cyl.json")

let handler = async (m) => {

    const LIMIT = 800000

    let db = []
    try {
        db = JSON.parse(fs.readFileSync(dbPath))
    } catch {
        return m.replycpf("Database tidak ditemukan")
    }

    let warningList = []

    db.forEach(row => {
        Object.keys(row.colors || {}).forEach(key => {
            const c = row.colors[key]
            if (!c?.WARNA) return

            const total = Number(c["TOTAL RUN"] || 0)

            if (total >= LIMIT) {
                warningList.push({
                    level: "🔴 OVER LIMIT",
                    nama: row["NAMA CYLINDER"],
                    unit: key,
                    warna: c.WARNA,
                    total
                })
            }
            else if (total >= LIMIT * 0.9) {
                warningList.push({
                    level: "🟡 MENDEKATI LIMIT",
                    nama: row["NAMA CYLINDER"],
                    unit: key,
                    warna: c.WARNA,
                    total
                })
            }
        })
    })

    if (!warningList.length)
        return m.replycpf("🟢 Semua cylinder dalam kondisi aman")

    let teks = "⚠ CYLINDER WARNING\n\n"

    warningList.forEach(item => {
        teks += `${item.level}
${item.nama}
Unit ${item.unit} (${item.warna})
Total : ${item.total}

`
    })

    m.replycpf(teks)
}

handler.help = ["warning"]
handler.tags = ["cylinder"]
handler.command = /^warning$/i
handler.usercpf = true

export default handler