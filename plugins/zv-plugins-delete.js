import fs from 'fs'
import path from 'path'

const folder = './plugins'

let handler = async (m, { conn, text, usedPrefix, command, isOwner }) => {
  await m.react('🕒')

  if (!isOwner) return m.reply('❌ Khusus owner.')

  if (!text) {
    await m.react('⚠️')
    return m.reply(`📦 Contoh:\n${usedPrefix + command} namaplugin.js`)
  }

  let namaFile = text.trim()
  if (namaFile.includes('/') || namaFile.includes('\\')) {
    await m.react('⚠️')
    return m.reply('⚠️ Nama file tidak valid.')
  }

  if (!namaFile.endsWith('.js')) namaFile += '.js'

  const filePath = path.join(folder, namaFile)
  if (!fs.existsSync(filePath)) {
    await m.react('⚠️')
    return m.reply(`❌ Plugin *${namaFile}* tidak ditemukan.`)
  }

  try {
    fs.unlinkSync(filePath)
    await m.react('✅')
    await m.reply(`✅ Plugin *${namaFile}* berhasil dihapus.`)
  } catch (e) {
    console.error(e)
    await m.react('⚠️')
    await m.reply('❌ Gagal menghapus plugin.')
  }
}

handler.help = ['delplugin <namafile>']
handler.tags = ['plugins']
handler.command = /^(deleteplugins|delplugins|delplugin)$/i
handler.owner = true

export default handler