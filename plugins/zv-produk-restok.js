let handler = async (m, { conn, text }) => {
    if (!text) throw '⚠️ Masukkan kode barang.'
    await m.react('🕒')
    let [kode, jumlah] = text.trim().split(/\s+/)
    
    let teks = await global.restokProduk(kode,jumlah) // <- pakai await
    await conn.reply(m.chat, teks, msg_image, {ai : true})   // <- balas ke chat
}

handler.help = ['restokproduk']
handler.tags = ['produk']
handler.command = /^restokproduk?$/i
handler.rowner = true
handler.group = false

export default handler