import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const dbPath = path.resolve(__dirname, "../database/db.cyl.json")

let handler = async (m, { conn, text }) => {

    if (!text || !text.includes("|")) return

    const [nama, unitStr, jumlahStr] = text.split("|")
    const jumlah = Number(jumlahStr)

    if (!nama || !unitStr || isNaN(jumlah))
        return m.replycpf("Format salah")

    const db = JSON.parse(fs.readFileSync(dbPath))
    const row = db.find(r => r["NAMA CYLINDER"] === nama)

    if (!row) return m.replycpf("Cylinder tidak ditemukan")

    const today = new Date().toISOString().slice(0, 10)

    let messageText = ""

    // =============================
    // UPDATE SEMUA UNIT
    // =============================
    if (unitStr === "all") {

        let updatedUnits = []

        Object.keys(row.colors || {}).forEach(k => {
            const color = row.colors[k]
            if (!color?.WARNA) return

            color.RUN = Number(color.RUN || 0) + jumlah
            color["TOTAL RUN"] = Number(color["TOTAL RUN"] || 0) + jumlah
            color["LAST RUN"] = today

            updatedUnits.push(`Unit ${k} - ${color.WARNA}`)
        })

        fs.writeFileSync(dbPath, JSON.stringify(db, null, 2))

        messageText = `✅ RUN berhasil ditambahkan ke SEMUA UNIT

Cylinder : ${nama}
Tambah : ${jumlah}
Tanggal : ${today}

${updatedUnits.join("\n")}`
    }

    // =============================
    // UPDATE SINGLE UNIT
    // =============================
    else {

        const unit = Number(unitStr)
        if (isNaN(unit))
            return m.replycpf("Unit tidak valid")

        const color = row.colors?.[unit]
        if (!color || !color.WARNA)
            return m.replycpf("Unit tidak ditemukan")

        color.RUN = Number(color.RUN || 0) + jumlah
        color["TOTAL RUN"] = Number(color["TOTAL RUN"] || 0) + jumlah
        color["LAST RUN"] = today

        fs.writeFileSync(dbPath, JSON.stringify(db, null, 2))

        messageText = `✅ RUN berhasil ditambahkan

Cylinder : ${nama}
Unit : ${unit}
Warna : ${color.WARNA}
Tambah : ${jumlah}
Total Baru : ${color["TOTAL RUN"]}
Last Run : ${today}`
    }

    // =============================
    // KIRIM BUTTON CEK CYLINDER
    // =============================
    await conn.sendMessage(m.chat, {
        text: messageText,
        footer: "Cylinder System",
        buttons: [
            {
                buttonId: `.statuscyl ${nama}`,
                buttonText: { displayText: "🔎 Cek Cylinder" },
                type: 1
            }
        ],
        headerType: 1
    }, { quoted: global.msg_cpf })
}

handler.command = /^runexec$/i
handler.admincpf = true
export default handler