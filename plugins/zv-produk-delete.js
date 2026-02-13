let handler = async (m, { conn, text }) => {
    if (!text) throw '⚠️ Masukkan kode barang.'
    await m.react('🕒')
    
    let teks = await deleteProduk(text) // <- pakai await
    await conn.reply(m.chat, teks, msg_image, {ai : true})   // <- balas ke chat
}

handler.help = ['delproduk']
handler.tags = ['produk']
handler.command = /^delproduk?$/i
handler.rowner = true
handler.group = false

export default handler

async function deleteProduk(kode) {
  // Pastikan produk ada
  if (!global.db.data.produk || !global.db.data.produk[kode]) {
    return `❌ Produk dengan kode "${kode}" tidak ditemukan!`
  }

  // Hapus produk
  delete global.db.data.produk[kode]

  // Simpan database
  await global.db.write()

  return `✅ Produk dengan kode "${kode}" berhasil dihapus!`
}