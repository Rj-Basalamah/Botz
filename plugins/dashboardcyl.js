import axios from "axios"

const SPREADSHEET_ID = "134fdyp-U4JfsXHN3cGn4N3XMPKEe8npVq8y83AKUwfM"
const SHEET_NAME = "Sheet1" // ganti sesuai nama sheet

// ================= PARSER WARNA =================
function parseColors(row) {
    const warnaArr = (row["WARNA"] || "")
        .split(",")
        .map(v => v.trim())
        .filter(v => v)

    // fallback parsing dari JML CODE CYL
    const totalMap = {}
    const parts = (row["JML CODE CYL"] || "").split(" ")

    for (let i = 0; i < parts.length; i += 2) {
        const key = parts[i]
        const val = parts[i + 1]
        if (key && val && !isNaN(val)) {
            totalMap[key.trim()] = val.trim()
        }
    }

    let colors = {}

    for (let i = 1; i <= 10; i++) {
        const warna = warnaArr[i - 1] || ""

        colors[i] = {
            WARNA: warna,
            "LAST RUN": row[`LAST RUN ${i}`] || "",
            RUN: row[`RUN ${i}`] || "",
            "TOTAL RUN":
                row[`TOTAL RUN ${i}`] ||
                totalMap[warna] ||
                ""
        }
    }

    return colors
}

// ================= HANDLER =================
let handler = async (m, { conn, text }) => {
    try {

        const url = `https://opensheet.elk.sh/${SPREADSHEET_ID}/${SHEET_NAME}`
        const { data } = await axios.get(url)

        if (!data || !data.length) {
            return m.reply("❌ Data kosong")
        }

        let rows = data

        // optional search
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

        const result = rows.map(row => {

            const colors = parseColors(row)

            return {
                LOKASI: row["LOKASI"] || "",
                NO: row["NO"] || "",
                KEDATANGAN: row["KEDATANGAN"] || "",
                OPNAME: row["OPNAME"] || "",
                "PLAN CODE 1": row["PLAN CODE 1"] || "",
                "PLANT CODE 2": row["PLANT CODE 2"] || "",
                "PLANT CODE 3": row["PLANT CODE 3"] || "",
                "PLANT CODE 4": row["PLANT CODE 4"] || "",
                "PLANT CODE 5": row["PLANT CODE 5"] || "",
                "NAMA CYLINDER SJ / LAMA": row["NAMA CYLINDER SJ / LAMA"] || "",
                "NAMA CYLINDER": row["NAMA CYLINDER"] || "",
                LEBAR: row["LEBAR"] || "",
                UP: row["UP"] || "",
                TINGGI: row["TINGGI"] || "",
                PITCH: row["PITCH"] || "",
                CIRCUM: row["CIRCUM"] || "",
                PANJANG: row["PANJANG"] || "",
                JML: row["JML"] || "",
                "CODE CYL": row["CODE CYL"] || "",
                KETERANGAN: row["KETERANGAN"] || "",
                "CYL MAKER": row["CYL MAKER"] || "",
                WARNA: row["WARNA"] || "",
                colors
            }
        })

        const jsonString = JSON.stringify(result, null, 2)

        await conn.sendMessage(m.chat, {
            document: Buffer.from(jsonString),
            mimetype: "application/json",
            fileName: "dashboard_cylinder.json"
        }, { quoted: m })

    } catch (err) {
        console.error(err)
        m.reply("❌ Gagal sinkron ke JSON\nPastikan Sheet Public Viewer")
    }
}

handler.help = ["dashboard", "dashboard <keyword>"]
handler.tags = ["database"]
handler.command = /^dashboard$/i

export default handler