global.restokProduk = async function (kode, jumlah) {
  let produk = global.db.data.produk || {}

  if (!produk[kode]) {
    return `❌ Produk dengan kode *${kode}* tidak ditemukan`
  }

  // Pastikan stok angka
  produk[kode].stok = parseInt(produk[kode].stok) || 0
  jumlah = parseInt(jumlah) || 0

  produk[kode].stok += jumlah
  await global.db.write()

  return `✅ Restok berhasil!\n📦 ${produk[kode].nama}\n🔖 Kode: ${kode}\n📦 Stok sekarang: ${produk[kode].stok}`
}

global.kurangiStok = async function (kode, jumlah) {
  let produk = global.db.data.produk || {}

  if (!produk[kode]) {
    return `❌ Produk dengan kode *${kode}* tidak ditemukan`
  }

  // Pastikan stok angka
  produk[kode].stok = parseInt(produk[kode].stok) || 0
  jumlah = parseInt(jumlah) || 0

  if (produk[kode].stok < jumlah) {
    return `⚠️ Stok tidak mencukupi!\n📦 ${produk[kode].nama}\n🔖 Kode: ${kode}\n📦 Stok tersedia: ${produk[kode].stok}`
  }

  produk[kode].stok -= jumlah
  await global.db.write()

  return `✅ Transaksi berhasil!\n📦 ${produk[kode].nama}\n🔖 Kode: ${kode}\n📦 Sisa stok: ${produk[kode].stok}`
}