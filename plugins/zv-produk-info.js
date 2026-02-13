let handler = async (m, { conn, text }) => {  
    if (!text) throw '⚠️ Masukkan kode barang.\nContoh: .cekproduk BRG001'  
    await cekProduk(conn, m.chat, text.trim(), msg_image, {ai : true} )  
}  
  
handler.help = ['infoproduk <kode>']  
handler.tags = ['produk']  
handler.command = /^infoproduk?$/i  
  
  
export default handler  
  
// =================================================  
// Fungsi utama cek produk  
// =================================================  
async function cekProduk(conn, chatId, kode, quoted) {  
  let produk = global.db.data.produk || {}  
  
  if (!produk[kode]) {  
    await conn.reply(chatId, `❌ Produk dengan kode *${kode}* tidak ditemukan`, quoted)  
    return  
  }  
  
  let p = produk[kode]  
  let teks = `🔎 *Detail Produk*  
📦 Nama: ${p.nama}  
🔖 Kode: ${kode}  
📦 Stok: ${p.stok}  
💰 Harga: Rp${p.harga}  
📝 Deskripsi: ${p.deskripsi}`  
  
  // Tombol ke arah jualproduk  
  let buttons = [  
    {  
      buttonId: `.jualproduk ${kode} 1`,  
      buttonText: { displayText: `🛒! Beli1 ${p.nama}` },  
      type: 1  
    },  
    {  
      buttonId: `.jualproduk ${kode} 5`,  
      buttonText: { displayText: `🛒 Beli 5 ${p.nama}` },  
      type: 1  
    },  
    {  
      buttonId: `.jualproduk ${kode} 10`,  
      buttonText: { displayText: `🛒 Beli 10 ${p.nama}` },  
      type: 1  
    }  
  ]  
  
  if (p.link_gambar && p.link_gambar.startsWith('http')) {  
    await conn.sendMessage(chatId, {  
      image: { url: p.link_gambar },  
      caption: teks,  
      footer: 'Pilih jumlah jual:',  
      buttons,  
      headerType: 4  
    }, { quoted })  
  } else {  
    await conn.sendMessage(chatId, {  
      text: teks,  
      footer: 'Pilih jumlah jual:',  
      buttons,  
      headerType: 1  
    }, { quoted })  
  }  
}