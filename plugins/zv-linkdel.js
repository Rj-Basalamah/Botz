
/*
✨ Fitur: Hapus Data Pribadi
*/

import fs from 'fs'

const dbPath = './database/pribadi.json'

let handler = async (m, { conn, text }) => {
  if (!text) {
    throw `❌ Format salah

Contoh:
.deldata foto|KTP`
  }

  let [kategori, nama] = text.split('|').map(v => v?.trim())
  if (!kategori || !nama) throw '❌ Kategori dan nama wajib diisi'

  if (!fs.existsSync(dbPath)) throw '❌ Database kosong'

  let db = JSON.parse(fs.readFileSync(dbPath, 'utf-8'))
  let user = db[m.sender]

  if (!user || !user[kategori]) throw '❌ Kategori tidak ditemukan'
  if (!Array.isArray(user[kategori])) throw '❌ Format data rusak'

  let sebelum = user[kategori].length

  user[kategori] = user[kategori].filter(
    v => v.nama?.toLowerCase().trim() !== nama.toLowerCase()
  )

  if (user[kategori].length === sebelum) {
    throw '❌ Data tidak ditemukan'
  }

  // Jika kategori kosong, hapus kategorinya
  if (user[kategori].length === 0) {
    delete user[kategori]
  }

  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2))

  await conn.reply(
    m.chat,
    `🗑️ *Data berhasil dihapus*

📁 Kategori: ${kategori}
📌 Nama: ${nama}`,
    global.msg_location ,
    { ai: true }
  )
}

handler.help = ['deldata <kategori>|<nama>']
handler.tags = ['private']
handler.command = /^deldata$/i
handler.onlyme = true

export default handler
