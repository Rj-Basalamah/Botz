import fs from 'fs'
import path from 'path'

const folder = './plugins'
const archiveFolder = './Archive_plugins'

// Pastikan folder archive ada
if (!fs.existsSync(archiveFolder)) {
  fs.mkdirSync(archiveFolder, { recursive: true })
}

let handler = async (m, { conn, text, usedPrefix, command }) => {
  await m.react('🕒')

  if (!text) {
    await m.react('⚠️')
    throw `⚠️ Silahkan isi nama file yang mau di-archive.\n\n📌 Contoh:\n${usedPrefix + command} tes.js`
  }

  let namaFile = text.trim()
  if (namaFile.includes('/') || namaFile.includes('\\')) {
    await m.react('⚠️')
    throw `⚠️ Nama file tidak valid.`
  }

  if (!namaFile.endsWith('.js')) namaFile += '.js'

  let filePath = path.join(folder, namaFile)
  let archivePath = path.join(archiveFolder, namaFile)

  if (!fs.existsSync(filePath)) {
    await m.react('⚠️')
    throw `❌ File *${namaFile}* tidak ditemukan di folder plugins.`
  }

  try {
    // Copy file ke folder archive (overwrite kalau sudah ada)
    fs.copyFileSync(filePath, archivePath)

    await m.react('✅')
    await m.reply(`📦 File *${namaFile}* berhasil di-archive.\n📂 Lokasi salinan: ${archivePath}\n\n(ℹ️ File asli tetap ada di folder plugins)`)
  } catch (e) {
    console.error(e)
    await m.react('⚠️')
    await m.reply('❌ Gagal meng-archive plugin.')
  }
}

handler.help = ['archiveplugin <namafile>']
handler.tags = ['plugins']
handler.command = /^archiveplugin$/i
handler.group = false
handler.rowner = true

export default handler