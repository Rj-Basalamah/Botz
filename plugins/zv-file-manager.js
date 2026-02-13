import fs from 'fs'
import path from 'path'

let handler = async (m, { conn, text }) => {
  await m.react('🕒')

  // ambil input: target path + keyword
  let [targetInput, keyword] = text ? text.trim().split(/\s+/) : []
  let target = targetInput ? targetInput : './'   // default "./"
  keyword = keyword ? keyword.toLowerCase() : ''

  // cek apakah path ada
  if (!fs.existsSync(target)) {
    await m.react('⚠️')
    throw `⚠️ Path *${target}* tidak ditemukan.`
  }

  let stats = fs.lstatSync(target)

  // === Kalau target adalah folder ===
  if (stats.isDirectory()) {
    let items = fs.readdirSync(target)
      .filter(f => keyword ? f.toLowerCase().startsWith(keyword) : true)

    if (items.length === 0) {
      await m.react('⚠️')
      throw keyword
        ? `⚠️ Tidak ada file/folder di *${target}* yang diawali dengan: ${keyword}`
        : `⚠️ Folder *${target}* kosong.`
    }

    let sections = []
    let folderRows = []
    let fileRows = []

    for (let f of items) {
      let fullPath = path.join(target, f)
      try {
        if (fs.lstatSync(fullPath).isDirectory()) {
          folderRows.push({
            title: `📁 ${f}/`,
            description: `Buka folder ${f}`,
            rowId: `.fm ${fullPath}`
          })
        } else {
          fileRows.push({
            title: `📄 ${f}`,
            description: `Lihat isi file ${f}`,
            rowId: `.fm ${fullPath}`
          })
        }
      } catch (e) {
        fileRows.push({
          title: `❓ ${f}`,
          description: `Tidak dapat diakses`,
          rowId: `.fm ${fullPath}`
        })
      }
    }

    if (folderRows.length) sections.push({ title: "📂 Folder", rows: folderRows })
    if (fileRows.length) sections.push({ title: "📑 File", rows: fileRows })

    await m.react('✅')

    return conn.sendMessage(m.chat, {
      text: `🔍 Isi folder *${target}* (${items.length} item)`,
      footer: '📂 File Manager',
      title: 'Pilih item untuk dibuka:',
      buttonText: '📂 Buka',
      sections,
      contextInfo: {
        externalAdReply: {
          title: "📂 File Manager",
          body: `Navigasi: ${target}`,
          thumbnailUrl: "https://files.catbox.moe/mrytin.jpg", // ganti sesuai thumbnail
          sourceUrl: "https://github.com", // link bebas
          mediaType: 1,
          renderLargerThumbnail: true
        }
      } , ai : true
    }, { quoted: global.msg_image } )
  }

  // === Kalau target adalah file ===
  if (stats.isFile()) {
    let content = fs.readFileSync(target, 'utf8')
    if (content.length > 10000) {
      content = content.slice(0, 4000) + '\n... (terpotong, file terlalu panjang)'
    }

    await m.react('✅')
    return m.reply(`📄 *Isi file:* ${target}\n\n\`\`\`\n${content}\n\`\`\``)
  }
}

handler.help = ['fm [folder/file] [keyword]']
handler.tags = ['file']
handler.command = /^fm$/i
handler.group = false
handler.rowner = true

export default handler