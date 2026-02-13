import fs from "fs"

const DB_PATH = "./database/db.cyl.json"

function cleanNumber(val) {
  if (!val) return ""
  let num = parseFloat(val)
  return Number.isInteger(num) ? String(num) : String(num)
}

function transformCylinder(data) {
  return data.map(item => {
    let newItem = { ...item }

    // Rapikan angka
    newItem.UP = cleanNumber(item.UP)
    newItem.PITCH = cleanNumber(item.PITCH)
    newItem.PANJANG = cleanNumber(item.PANJANG)

    // Isi WARNA dari kolom 1-10 ke colors
    for (let i = 1; i <= 10; i++) {
      let key = String(i)
      let warnaValue = (item[key] || "").trim()

      if (newItem.colors && newItem.colors[key]) {
        newItem.colors[key]["WARNA"] = warnaValue
      }

      delete newItem[key]
    }

    // Hapus field tidak perlu
    delete newItem.R
    delete newItem.R2

    return newItem
  })
}

let handler = async (m, { conn }) => {
  try {
    if (!fs.existsSync(DB_PATH))
      return m.reply("❌ File database tidak ditemukan.")

    let raw = JSON.parse(fs.readFileSync(DB_PATH))
    let result = transformCylinder(raw)

    fs.writeFileSync(DB_PATH, JSON.stringify(result, null, 2))

    m.reply("✅ Database cylinder berhasil diperbaiki & disimpan ulang.")
  } catch (err) {
    console.error(err)
    m.reply("❌ Terjadi error saat proses transform database.")
  }
}

handler.command = /^fixdb$/i
handler.rowner = true

export default handler