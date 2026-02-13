import fs from 'fs'
import path from 'path'

let pendingDelete = {}

let handler = async (m, { conn, text }) => {
  if (!text) throw `⚠️ Masukkan nama file/folder yang ingin dihapus.\n\nContoh:\n• .del data.json\n• .del plugins/test.js\n• .del tmp`

  let target = path.join(process.cwd(), text.trim())
  if (!fs.existsSync(target)) throw `⚠️ File/folder *${text}* tidak ditemukan.`

  pendingDelete[m.sender] = { target, name: text.trim() }

  let caption = `⚠️ Yakin mau hapus *${text.trim()}* ?\n\n⏳ Opsi ini akan hilang dalam 30 detik.`

  const buttons = [
    { buttonId: `.delyes ${text.trim()}`, buttonText: { displayText: '✅ Ya' }, type: 1 },
    { buttonId: `.delno ${text.trim()}`, buttonText: { displayText: '❌ Batal' }, type: 1 }
  ]

  await conn.sendMessage(m.chat, { 
    text: caption, 
    buttons, 
    headerType: 1 
  }, { quoted: m })

  // auto expire setelah 30 detik
  setTimeout(() => {
    if (pendingDelete[m.sender]) {
      delete pendingDelete[m.sender]
      conn.sendMessage(m.chat, { text: `⏳ Konfirmasi hapus *${text.trim()}* sudah kadaluarsa.` }, { quoted: m })
    }
  }, 30_000)
}

// konfirmasi hapus
let delYes = async (m, { conn }) => {
  let { target, name } = pendingDelete[m.sender] || {}
  if (!target) return m.reply(`⚠️ Tidak ada file/folder yang menunggu konfirmasi.`)
  try {
    let stats = fs.lstatSync(target)
    if (stats.isDirectory()) {
      fs.rmSync(target, { recursive: true, force: true })
      await m.reply(`🗑️ Folder *${name}* berhasil dihapus.`)
    } else {
      fs.unlinkSync(target)
      await m.reply(`🗑️ File *${name}* berhasil dihapus.`)
    }
  } catch (e) {
    await m.reply(`⚠️ Gagal menghapus *${name}*: ${e.message}`)
  }
  delete pendingDelete[m.sender]
}

// batal hapus
let delNo = async (m, { conn }) => {
  if (pendingDelete[m.sender]) {
    await m.reply(`❌ Hapus *${pendingDelete[m.sender].name}* dibatalkan.`)
    delete pendingDelete[m.sender]
  } else {
    await m.reply(`⚠️ Tidak ada file/folder yang menunggu konfirmasi.`)
  }
}

handler.help = ['delet [file/folder]']
handler.tags = ['file']
handler.command = /^delet$/i
handler.owner = true

// handler tambahan untuk button
let yes = { command: /^delyes/i, rowner: true, handler: delYes }
let no  = { command: /^delno/i, rowner: true, handler: delNo }

export default [handler, yes, no]