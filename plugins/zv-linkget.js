
/*
✨ Fitur: Ambil Data Pribadi
*/

import fs from 'fs'

const dbPath = './database/pribadi.json'

let handler = async (m, { conn, text }) => {
  if (!text) {
    throw `❌ Format salah

Contoh:
.getdata foto|KTP`
  }

  let [kategori, nama] = text.split('|').map(v => v?.trim())
  if (!kategori || !nama) throw '❌ Kategori dan nama wajib diisi'

  if (!fs.existsSync(dbPath)) throw '❌ Database kosong'

  let db = JSON.parse(fs.readFileSync(dbPath))
  let user = db[m.sender]

  if (!user || !user[kategori]) throw '❌ Kategori tidak ditemukan'

  let data = user[kategori].find(v => v.nama.toLowerCase() === nama.toLowerCase())
  if (!data) throw '❌ Data tidak ditemukan'

  let teks = `📄 *DATA PRIBADI*

📁 Kategori: ${kategori}
📌 Nama: ${data.nama}
📄 Isi: ${data.isi}
🕒 Waktu: ${data.waktu}`

  await conn.reply(m.chat, teks, global.msg_doc,{ai: true} )
}

handler.help = ['getdata <kategori>|<nama>']
handler.tags = ['private']
handler.command = /^getdata$/i
handler.onlyme = true

export default handler
