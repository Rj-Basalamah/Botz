import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const dbPath = path.resolve(__dirname, "../database/db.cyl.json")

let handler = async (m) => {

    let db = []
    try {
        db = JSON.parse(fs.readFileSync(dbPath))
    } catch {
        return m.replycpf("Database tidak ditemukan")
    }

    let list = []

    db.forEach(row => {
        Object.keys(row.colors || {}).forEach(key => {
            const c = row.colors[key]
            if (!c?.WARNA) return

            list.push({
                nama: row["NAMA CYLINDER"],
                unit: key,
                warna: c.WARNA,
                total: Number(c["TOTAL RUN"] || 0)
            })
        })
    })

    if (!list.length)
        return m.replycpf("Data tidak tersedia")

    // Urutkan dari terbesar
    list.sort((a, b) => b.total - a.total)

    const top = list.slice(0, 10)

    let teks = "🏆 TOP CYLINDER (By Total Run)\n\n"

    top.forEach((item, i) => {
        teks += `${i + 1}. ${item.nama}
Unit ${item.unit} (${item.warna})
Total : ${item.total}

`
    })

    m.replycpf(teks)
}

handler.help = ["top"]
handler.tags = ["cylinder"]
handler.command = /^top$/i
handler.usercpf = true
export default handler