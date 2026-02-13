import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const dbPath = path.resolve(__dirname, "../database/db.cyl.json")


async function sendUnitList(conn, m, row, jumlah) {

    const unitKeys = Object.keys(row.colors)
        .filter(k => row.colors[k].WARNA)

    if (!unitKeys.length)
        return m.replycpf("Tidak ada unit warna")

    const rows = []

    // ✅ Tambah opsi semua unit
    rows.push({
        title: `✅ Semua Unit`,
        description: `Tambah RUN ${jumlah} ke semua unit`,
        rowId: `.runexec ${row["NAMA CYLINDER"]}|all|${jumlah}`
    })

    // List per unit
    unitKeys.forEach(k => {
        rows.push({
            title: `Unit ${k} - ${row.colors[k].WARNA}`,
            description: `Tambah RUN ${jumlah}`,
            rowId: `.runexec ${row["NAMA CYLINDER"]}|${k}|${jumlah}`
        })
    })

    return conn.sendMessage(m.chat, {
        text: `Pilih Unit untuk ${row["NAMA CYLINDER"]}`,
        footer: "Run System",
        title: "List Unit",
        buttonText: "Pilih Unit",
        sections: [{
            title: "Unit Cylinder",
            rows
        }]
    }, { quoted: global.msg_cpf })
}

let handler = async (m, { conn, command, text }) => {

    const db = JSON.parse(fs.readFileSync(dbPath))

    // ================= .run =================
    if (command === "run") {

        if (!text) return m.replycpf("Format:\n.run <nama/plant> <jumlah>")

        const args = text.trim().split(" ")
        const jumlah = Number(args.pop())
        const keyword = args.join(" ").toLowerCase()

        if (!keyword || isNaN(jumlah))
            return m.replycpf("Contoh:\n.run ABC123 1500")

        const results = db.filter(row => {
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

        if (!results.length)
            return m.replycpf("Cylinder tidak ditemukan")

        if (results.length > 1) {

            const sections = [{
                title: "Pilih Cylinder",
                rows: results.slice(0, 15).map(r => ({
                    title: r["NAMA CYLINDER"],
                    description: `Tambah RUN ${jumlah}`,
                    rowId: `.runpick ${r["NAMA CYLINDER"]}|${jumlah}`
                }))
            }]

            return conn.sendMessage(m.chat, {
                text: `Ditemukan ${results.length} cylinder.`,
                footer: "Run System",
                title: "List Cylinder",
                buttonText: "Pilih",
                sections
            }, { quoted: global.msg_cpf })
        }

        return sendUnitList(conn, m, results[0], jumlah)
    }

    // ================= .runpick =================
    if (command === "runpick") {

        const [nama, jumlahStr] = text.split("|")
        const jumlah = Number(jumlahStr)
        if (!nama || isNaN(jumlah)) return

        const row = db.find(r => r["NAMA CYLINDER"] === nama)
        if (!row) return

        return sendUnitList(conn, m, row, jumlah)
    }
}
handler.help = ["run <nama cylinder> <jml run>"]
handler.tags = ["database","cylinder"]
handler.command = /^(run|runpick)$/i
handler.admincpf = true
export default handler