
/*
✨ Fitur: List Kategori Data Pribadi
*/

import fs from 'fs'

const dbPath = './database/pribadi.json'

let handler = async (m, { conn }) => {
  if (!fs.existsSync(dbPath)) throw '❌ Database kosong'

  let db = JSON.parse(fs.readFileSync(dbPath))
  let user = db[m.sender]

  if (!user) throw '❌ Kamu belum punya kategori'

  let kategori = Object.keys(user)
  if (!kategori.length) throw '❌ Belum ada kategori'

  let teks = '📁 *KATEGORI DATA PRIBADI*\n\n'
  kategori.forEach((k, i) => {
    teks += `${i + 1}. ${k} (${user[k].length})\n`
  })

  await conn.reply(m.chat, teks, global.msg_doc,{ai:true})
}

handler.help = ['listkategori']
handler.tags = ['private']
handler.command = /^listkategori$/i
handler.onlyme = true

export default handler
