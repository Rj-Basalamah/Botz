import fs from 'fs'
import path from 'path'

const folder = './plugins'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  await m.react('🕒')

  if (!text) {
    await m.react('⚠️')
    throw `⚠️ Silahkan isi nama file lama dan baru.\n\n📌 Contoh:\n${usedPrefix + command} lama.js baru.js`
  }

  let [namaLama, namaBaru] = text.split(' ')
  if (!namaLama || !namaBaru) {
    await m.react('⚠️')
    throw `⚠️ Format salah.\n\n📌 Contoh:\n${usedPrefix + command} lama.js baru.js`
  }

  // pastikan ada ekstensi .js
  if (!namaLama.endsWith('.js')) namaLama += '.js'
  if (!namaBaru.endsWith('.js')) namaBaru += '.js'

  let pathLama = path.join(folder, namaLama)
  let pathBaru = path.join(folder, namaBaru)

  if (!fs.existsSync(pathLama)) {
    await m.react('⚠️')
    throw `⚠️ File tidak ditemukan: ${namaLama}`
  }

  // kalau file baru sudah ada, cegah overwrite
  if (fs.existsSync(pathBaru)) {
    await m.react('⚠️')
    throw `⚠️ File dengan nama ${namaBaru} sudah ada.`
  }

  fs.renameSync(pathLama, pathBaru)

  await m.react('✅')
  await m.reply(`✅ File berhasil diganti nama:\n📂 ${namaLama} ➝ ${namaBaru}`)
}

handler.help = ['renameplugins <lama.js> <baru.js>']
handler.tags = ['plugins']
handler.command = /^renameplugins$/i
handler.group = false
handler.rowner = true

export default handler