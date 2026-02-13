let handler = async (m, { conn, text }) => {
    if (!text) throw '⚠️ Masukkan kode dan jumlah.\nContoh: .jualproduk BRG001 2'
    let [kode, jumlah] = text.trim().split(/\s+/)
    let teks = await global.kurangiStok(kode, jumlah)
    await conn.reply(m.chat, teks, msg_image, {ai : true})
}
handler.help = ['jualproduk']
handler.tags = ['produk ']
handler.command = /^jualproduk?$/i
export default handler