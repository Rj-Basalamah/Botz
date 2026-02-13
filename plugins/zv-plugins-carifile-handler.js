import fs from 'fs'

const folder = './plugins'

let handler = async (m, { conn, text, usedPrefix }) => {
  await m.react('🕒')

  if (!fs.existsSync(folder)) {
    await m.react('⚠️')
    throw `⚠️ Folder *plugins* belum ada.`
  }

  let args = text ? text.trim().toLowerCase().split(' ') : []
  let keyword = args[0] || ''
  let mode = args[1] || '' // hapus / lihat / archive

  let files = fs.readdirSync(folder)
    .filter(f => f.endsWith('.js'))
    .filter(f => keyword ? f.toLowerCase().includes(keyword) : true)

  if (!files.length) {
    await m.react('⚠️')
    throw keyword
      ? `⚠️ Tidak ada plugins cocok dengan: *${keyword}*`
      : `⚠️ Folder *plugins* kosong.`
  }

  let total = files.length

  // bikin rows
  let makeRows = (cmd, desc, emoji) => files.map((f, i) => ({
    title: `${i + 1}. ${f}`,
    rowId: `${usedPrefix}${cmd} ${f}`,
    description: `${emoji} ${desc}`
  }))

  let listText = (emoji) => files.map((f, i) => `${i + 1}. ${emoji} ${f}`).join('\n')

  await m.react('✅')

  // fungsi kirim sesuai mode
  let sendList = async (tipe) => {
    if (tipe === 'lihat') {
      await conn.sendMessage(m.chat, {
        text: `${listText('📖')}`,
        footer: `📂 Plugins Manager • Total: ${total}`,
        title: "🔍 Lihat Plugins",
        buttonText: "Pilih Plugins",
        sections: [{ title: "📖 Lihat Plugins", rows: makeRows('lihatplugins', 'Lihat isi plugins', '📖') }]
      }, { quoted: m })
    } else if (tipe === 'hapus') {
      await conn.sendMessage(m.chat, {
        text: `${listText('🗑️')}`,
        footer: `📂 Plugins Manager • Total: ${total}`,
        title: "🗑️ Delete Plugins",
        buttonText: "Pilih Plugins",
        sections: [{ title: "🗑️ Delete Plugins", rows: makeRows('delplugins', 'Hapus plugins ini', '🗑️') }]
      }, { quoted: m })
    } else if (tipe === 'archive') {
      await conn.sendMessage(m.chat, {
        text: `${listText('📦')}`,
        footer: `📂 Plugins Manager • Total: ${total}`,
        title: "📦 Archive Plugins",
        buttonText: "Pilih Plugins",
        sections: [{ title: "📦 Archive Plugins", rows: makeRows('archiveplugins', 'Arsipkan plugins ini', '📦') }],
        buttons: [
          { buttonId: `${usedPrefix}archivepluginsall`, buttonText: { displayText: "📦 Archive Semua" }, type: 1 }
        ],
        headerType: 4
      }, { quoted: global.msg_image, ai : true})
    }
  }

  // cek mode
  if (mode) {
    await sendList(mode)
  } else {
    await sendList('lihat')
    await sendList('hapus')
    await sendList('archive')
  }
}

handler.help = ['handlerplugins [keyword] (lihat|hapus|archive)']
handler.tags = ['plugins']
handler.command = /^handlerplugins$/i
handler.group = false
handler.rowner = true

export default handler