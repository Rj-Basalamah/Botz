import fs from 'fs'

let handler = async (m, { conn }) => {
  let produk = global.db.data.produk || {}

  if (Object.keys(produk).length === 0) {
    return conn.reply(m.chat, '⚠️ Belum ada produk yang disetting.', msg_image)
  }

  // ========== CAPTION LIST PRODUK ==========
  let caption = `┌✦ *⚕️📦 DAFTAR PRODUK⚕️* \n`
  for (let kode in produk) {
    let p = produk[kode]
    caption += `┊• *${p.nama || 'Tanpa Nama'}* (Rp${Number(p.harga || 0).toLocaleString('id-ID')})\n`
  }

caption += `╚┈┈┈┈┈┈┈┈┈┈┈┈┈✧`
  // ========== LIST ROW BUTTON ==========
  let sections = [
    {
      title: "🛒 PILIH PRODUK",
      rows: []
    }
  ]

  for (let kode in produk) {
    let p = produk[kode]
    sections[0].rows.push({
      title: `${p.nama || 'Tanpa Nama'} (${kode})`,
      description: `Stok: ${p.stok || 0} | Harga: Rp${Number(p.harga || 0).toLocaleString('id-ID')}`,
      rowId: `.infoproduk ${kode}`
    })
  }
let loadd = [
 '《██▒▒▒▒▒▒▒▒▒▒▒》10%',
 '《████▒▒▒▒▒▒▒▒▒》30%',
 '《███████▒▒▒▒▒▒》50%',
 '《██████████▒▒▒》70%',
 '《█████████████》100%',
 '𝙻𝙾𝙰𝙳𝙸𝙽𝙶 𝙲𝙾𝙼𝙿𝙻𝙴𝚃𝙴𝙳...'
 ]

let { key } = await conn.sendMessage(m.chat, {text: '_Loading_'})//Pengalih isu

for (let i = 0; i < loadd.length; i++) {
await conn.sendMessage(m.chat, {text: loadd[i], edit: key })}

  // ========== KIRIM GAMBAR DULU ==========
  let thumbBanner = fs.readFileSync('./media/umimira.jpg')
  await conn.sendMessage(m.chat, { 
    image: thumbBanner, 
    caption: "🌸 Selamat datang di *Umimira Collection*"
  }, { quoted: msg_image, ai : true })

  // ========== LALU KIRIM CAPTION + LIST ==========
  let listMessage = {
    text: caption,
    footer: "📌 Klik tombol di bawah untuk pilih produk",
    title: "",
    buttonText: "🛒 Pilih Produk",
    sections
  }

  await conn.sendMessage(m.chat, listMessage , { quoted: msg_image, ai : true })
}

handler.help = ['produk']
handler.tags = ['produk']
handler.command = /^produk$/i

export default handler