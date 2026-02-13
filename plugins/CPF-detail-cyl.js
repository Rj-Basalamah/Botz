import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const dbPath = path.resolve(__dirname, "../database/db.cyl.json")

let handler = async (m, { text }) => {

    if (!text) return

    const [nama, index] = text.split("|")

    if (!fs.existsSync(dbPath)) return

    const db = JSON.parse(fs.readFileSync(dbPath))

    const row = db.find(r => r["NAMA CYLINDER"] === nama)
    if (!row) return

    const color = row.colors?.[index]
    if (!color) return

    const unitNumber = index // ini nomor unit

    let teks = `🎨 *DETAIL WARNA CYLINDER*

🧾 Nama Cylinder : ${nama}
🏷 Unit : ${unitNumber}
🎨 Warna : ${color.WARNA}

📅 Last Run : ${color["LAST RUN"] || ""}
▶ Run : ${color.RUN || ""}
📊 Total Run : ${color["TOTAL RUN"] || ""}
`

    m.replycpf(teks)
}

handler.help = []
handler.tags = ["database","cylinder"]
handler.command = /^detailcyl$/i
handler.usercpf = true 

export default handler