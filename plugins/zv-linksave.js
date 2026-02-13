
/*
✨ Fitur: Simpan Data Pribadi (Kategori Bebas)
🔐 Database: database/pribadi.json
🤖 Type: Plugin ESM
*/

import fs from 'fs'
import path from 'path'

const dbPath = './database/pribadi.json'

let handler = async (m, { conn, text }) => {
  if (!text) {
    throw `❌ Format salah

Contoh:
.savelink foto|KTP,drive.google.com/xxx
.savelink slip_gaji|Gaji Desember,PDF di lemari`
  }

  let [kategoriPart, dataPart] = text.split('|')
  if (!kategoriPart || !dataPart) throw '❌ Format kategori salah'

  let kategori = kategoriPart.trim().toLowerCase()
  let [nama, isi] = dataPart.split(',').map(v => v?.trim())

  if (!kategori || !nama || !isi) {
    throw '❌ Kategori, nama, dan isi wajib diisi'
  }

  // Pastikan folder database ada
  let dir = path.dirname(dbPath)
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })

  // Load database
  let db = {}
  if (fs.existsSync(dbPath)) {
    db = JSON.parse(fs.readFileSync(dbPath))
  }

  let userId = m.sender

  // Inisialisasi user
  if (!db[userId]) db[userId] = {}

  // Inisialisasi kategori (bebas)
  if (!db[userId][kategori]) db[userId][kategori] = []

  // Simpan data
  db[userId][kategori].push({
    nama,
    isi,
    waktu: new Date().toISOString()
  })

  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2))

  await conn.reply(
    m.chat,
    `✅ *Data pribadi tersimpan*

📁 Kategori: ${kategori}
📌 Nama: ${nama}
📄 Isi: ${isi}`,
    global.msg_location, 
	{ai : true} 
  )
}

handler.help = ['savelink <kategori>|<nama>,<isi>']
handler.tags = ['private']
handler.command = /^savelink$/i
handler.onlyme = true

export default handler
