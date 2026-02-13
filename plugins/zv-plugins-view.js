import fs from 'fs'
import path from 'path'

const folder = './plugins'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  await m.react('🕒')

  if (!text) {
    await m.react('⚠️')
    throw `⚠️ Silahkan isi nama file.\n\n📌 Contoh:\n${usedPrefix + command} tes.js`
  }

  let namaFile = text.trim()
  if (!namaFile.endsWith('.js')) namaFile += '.js'

  let filePath = path.join(folder, namaFile)

  if (!fs.existsSync(filePath)) {
    await m.react('⚠️')
    throw `⚠️ File tidak ditemukan: ${namaFile}`
  }

  let isiFile = fs.readFileSync(filePath, 'utf8')

  await m.react('✅')
  await m.reply(`📂 *Isi file ${namaFile}:*\n\n\`\`\`js\n${isiFile}\n\`\`\``)
}

handler.help = ['lihatplugins <nama file>']
handler.tags = ['plugins']
handler.command = /^lihatplugins$/i
handler.group = false
handler.rowner = true

export default handler