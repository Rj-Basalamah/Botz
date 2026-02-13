import fs from 'fs'
import path from 'path'

// Folder penyimpanan
const folder = './plugins'

// Pastikan folder ada
if (!fs.existsSync(folder)) {
  fs.mkdirSync(folder, { recursive: true })
}

// Fungsi simpan file
function saveFile(namaFile, isiFile) {
  const filePath = path.join(folder, namaFile)
  fs.writeFileSync(filePath, isiFile, 'utf8')
  return `✅ File berhasil disimpan di: ${filePath}`
}

let handler = async (m, { conn, text, usedPrefix, command }) => {
  let reaction = '🕒'
  await m.react(reaction)

  if (!text) {
    await m.react('⚠️')
    throw `⚠️ Silahkan isi nama file.\n\n📌 Contoh:\n${usedPrefix + command} tes.js`
  }

  let namaFile = text.trim()
  if (!namaFile.endsWith('.js')) namaFile += '.js'

  // Deteksi dari reply
  let isiFile = m.quoted?.text || m.quoted?.caption || ''
  if (!isiFile) {
    await m.react('⚠️')
    throw `⚠️ Tidak bisa mendeteksi isi script.\n\nGunakan reply berkas/code.\n\n📌 Contoh:\n${usedPrefix + command} pluginBaru.js`
  }

  let teks = saveFile(namaFile, isiFile)

  let emojiList = ['🎉', '✨', '👑', '🥳', '💎']
  let randomEmoji = emojiList[Math.floor(Math.random() * emojiList.length)]

  await m.react('✅')
  await m.reply(`${randomEmoji} ${teks}`)
}

handler.help = ['saveplugins <nama file>']
handler.tags = ['owner']
handler.command = /^saveplugins?$/i
handler.group = false
handler.rowner = true

export default handler