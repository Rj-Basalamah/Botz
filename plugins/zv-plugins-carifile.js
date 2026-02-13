import fs from 'fs'
import path from 'path'

const folder = './plugins'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  await m.react('🕒')

  let keyword = text ? text.trim().toLowerCase() : ''

  // pastikan folder ada
  if (!fs.existsSync(folder)) {
    await m.react('⚠️')
    throw `⚠️ Folder plugins belum ada.`
  }

  // baca isi folder
  let files = fs.readdirSync(folder)
    .filter(f => f.endsWith('.js'))
    .filter(f => keyword ? f.toLowerCase().startsWith(keyword) : true)

  if (files.length === 0) {
    await m.react('⚠️')
    throw keyword
      ? `⚠️ Tidak ada file plugin yang diawali dengan: ${keyword}`
      : `⚠️ Folder plugins kosong.`
  }

  // list text
  let listText = files.map((f, i) => `${i + 1}. 📂 ${f}`).join('\n')

  await m.react('✅')

  await conn.sendMessage(m.chat, {
    text: `🔍 Hasil pencarian (${files.length} file):\n\n${listText}`,
    footer: '📂 Plugin Manager',
    buttons: [
      { buttonId: `.handlerplugins  ${keyword} lihat`, buttonText: { displayText: '📖 Lihat Plugins' }, type: 1 },
      { buttonId: `.handlerplugins ${keyword} hapus`, buttonText: { displayText: '🗑️ Delete Plugins' }, type: 1 },
      { buttonId: `.handlerplugins ${keyword} archive`, buttonText: { displayText: '📦 Archive Plugins' }, type: 1 }
    ],
    headerType: 4
  }, { quoted: global.msg_image , ai : true})
}

handler.help = ['cariplugins [awalan]']
handler.tags = ['plugins']
handler.command = /^cariplugins$/i
handler.group = false
handler.rowner = true

export default handler