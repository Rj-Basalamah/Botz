import axios from "axios"

const SPREADSHEET_ID = "134fdyp-U4JfsXHN3cGn4N3XMPKEe8npVq8y83AKUwfM"
const SHEET_NAME = "Sheet1" // ganti sesuai nama sheet

let handler = async (m, { conn, text }) => {
    try {

        const url = `https://opensheet.elk.sh/${SPREADSHEET_ID}/${SHEET_NAME}`
        const { data } = await axios.get(url)

        if (!data || !data.length) {
            return m.reply("❌ Data sheet kosong")
        }

        let rows = data

        // 🔎 Jika ada pencarian
        if (text) {
            const keyword = text.toLowerCase()

            rows = data.filter(row =>
                Object.values(row).some(val =>
                    String(val || "").toLowerCase().includes(keyword)
                )
            )

            if (!rows.length) {
                return m.reply("❌ Data tidak ditemukan")
            }
        }

        // 🔥 Susun ulang agar kosong tetap ""
        const jsonResult = rows.map(row => {
            let obj = {}
            for (let key in row) {
                obj[key] = row[key] || ""
            }
            return obj
        })

        const jsonString = JSON.stringify(jsonResult, null, 2)

        // 📎 Kirim sebagai file JSON
        await conn.sendMessage(m.chat, {
            document: Buffer.from(jsonString),
            mimetype: "application/json",
            fileName: text ? "hasil_filter.json" : "data_sheet.json"
        }, { quoted: m })

    } catch (e) {
        console.error(e)
        m.reply("❌ Gagal mengambil data sheet")
    }
}

handler.help = ["sheetjson", "sheetjson <keyword>"]
handler.tags = ["database"]
handler.command = /^sheetjson$/i

export default handler