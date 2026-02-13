import fs from "fs"
import path from "path"

let handler = async (m) => {
  const inputPath = "./database/db.cylinder.json"
  const outputPath = "./database/db.cylinder.fixed.json"

  if (!fs.existsSync(inputPath)) {
    return m.reply("❌ File db.cylinder.json tidak ditemukan.")
  }

  const raw = JSON.parse(fs.readFileSync(inputPath, "utf-8"))

  function formatNumber(val) {
    if (!val) return ""
    let num = val.toString().replace(/\./g, "")
    if (isNaN(num)) return val
    return Number(num).toLocaleString("id-ID")
  }

  const result = raw.map(item => {
    let newItem = { ...item }

    // Perbaiki key NAMA CYLINDER (hapus spasi belakang)
    if (newItem["NAMA CYLINDER "]) {
      newItem["NAMA CYLINDER"] = newItem["NAMA CYLINDER "]
      delete newItem["NAMA CYLINDER "]
    }

    let colors = {}

    for (let i = 1; i <= 10; i++) {
      let warna = newItem[String(i)] || ""

      let lastRunKey = i === 1 ? "LAST RUN" : `LAST RUN.${i - 1}`
      let runKey = i === 1 ? "RUN" : `RUN.${i - 1}`
      let totalRunKey = i === 1 ? "TOTAL RUN" : `TOTAL RUN.${i - 1}`

      colors[String(i)] = {
        WARNA: warna.trim(),
        "LAST RUN": newItem[lastRunKey] || "",
        "RUN": newItem[runKey] || "",
        "TOTAL RUN": formatNumber(newItem[totalRunKey])
      }

      delete newItem[String(i)]
      delete newItem[lastRunKey]
      delete newItem[runKey]
      delete newItem[totalRunKey]
    }

    newItem.colors = colors

    return newItem
  })

  fs.writeFileSync(outputPath, JSON.stringify(result, null, 2))

  m.reply("✅ Berhasil convert ke struktur colors.\nFile: db.cylinder.fixed.json")
}

handler.command = /^fixcyl$/i

export default handler