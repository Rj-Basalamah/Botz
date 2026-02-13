import fetch from 'node-fetch'
import FormData from 'form-data'
import { fileTypeFromBuffer } from 'file-type'
const { proto, prepareWAMessageMedia } = (await import('@adiwajshing/baileys')). default


let handler = async (m, { conn, text, usedPrefix, command }) => {
  await m.react('🕒')
  let link_gambar = "https://files.catbox.moe/0wl5i3.jpg" // default gambar

  try {
    let q = m.quoted ? m.quoted : m
    let mime = (q.msg || q).mimetype || q.mediaType || ''
    if (mime && mime !== 'conversation') {
      let media = await q.download()
      link_gambar = await uploadFile(media)
    }
  } catch (e) {
    link_gambar = "https://files.catbox.moe/0wl5i3.jpg"
  }

  if (!text) {
    await m.react('⚠️')
    throw `Contoh: ${usedPrefix + command} KODE123 , Nama Barang , 10 , 50000 , Deskripsi produk\n\nKirim dengan gambar untuk menambahkan gambar produk.`
  }

  let [kode, nama, stok, harga, deskripsi] = text.split(',').map(v => v?.trim())
  if (!kode || !nama || !stok || !harga || !deskripsi) {
    throw `Format salah!\n\nContoh: ${usedPrefix + command} KODE123 | Nama Barang | 10 | 50000 | Deskripsi produk`
  }

  let notifesucces = await addProduk(kode, nama, stok, harga, deskripsi, link_gambar)
  let emojiList = ['🎉', '✨', '👑', '🥳', '💎']
  let randomEmoji = emojiList[Math.floor(Math.random() * emojiList.length)]

  await m.react('✅')
  await m.reply(`
${randomEmoji} *PRODUK BARU*

🆔 *Kode Barang:* ${kode}
👤 *Nama:* ${nama}
📦 *Stok:* ${stok}
💰 *Harga:* Rp${harga}
📝 *Deskripsi:* ${deskripsi}
🖼️ *Gambar:* ${link_gambar}

${notifesucces}
`.trim())
}

handler.help = ['Kode Brang | "Nama Barang" | stok | harga | deskripsi']
handler.tags = ['produk']
handler.command = /^(add|tambah|\+)p(roduk)?$/i

handler.group = false
handler.rowner = true

export default handler


async function addProduk(kode, nama, stok, harga, deskripsi, link_gambar) {
  // Pastikan produk sudah ada di struktur db
  if (!db.data.produk) db.data.produk = {}

  // Cek kalau kode sudah dipakai
  if (db.data.produk[kode]) {
    return `❌ Produk dengan kode "${kode}" sudah ada!`
  }

  // Tambahkan produk baru
  db.data.produk[kode] = {
    nama,
    stok,
    harga,
    deskripsi,
    link_gambar
  }

  // Simpan database
  await db.write()

  return `✅ Produk "${nama}" berhasil ditambahkan dengan kode: ${kode}`
}

async function uploadFile(buffer) {
    const uploadServices = [catbox, pomf2, quAx, telegraph, tmpfiles];

    for (const upload of uploadServices) {
        try {
            return await upload(buffer);
        } catch (e) { }
    }
    throw new Error('Semua layanan gagal mengunggah file.');
}

/**
 * @param {string}
 * @returns {Promise<string>}
 */
async function shortUrl(url) {
    try {
        let res = await fetch(`https://tinyurl.com/api-create.php?url=${encodeURIComponent(url)}`);
        if (!res.ok) throw new Error();
        return await res.text();
    } catch {
        return url;
    }
}

/**
 * upload to catbox
 */
async function catbox(buffer) {
    const { ext, mime } = (await fileTypeFromBuffer(buffer)) || { ext: 'bin', mime: 'application/octet-stream' };
    const form = new FormData();
    form.append('reqtype', 'fileupload');
    form.append('fileToUpload', buffer, { filename: `file.${ext}`, contentType: mime });

    const res = await fetch('https://catbox.moe/user/api.php', { method: 'POST', body: form });
    if (!res.ok) throw new Error();
    return await res.text();
}

/**
 * try if failed continue Uploading file to Pomf2 
 */
async function pomf2(buffer) {
    const { ext } = (await fileTypeFromBuffer(buffer)) || { ext: 'bin' };
    const form = new FormData();
    form.append('files[]', buffer, { filename: `file.${ext}`, contentType: 'application/octet-stream' });

    const res = await fetch('https://pomf2.lain.la/upload.php', { method: 'POST', body: form });
    const json = await res.json();
    if (!json.files || !json.files[0].url) throw new Error();
    return json.files[0].url;
}

/**
 * try if failed continue Uploading file to Qu.ax
 */
async function quAx(buffer) {
    const { ext } = (await fileTypeFromBuffer(buffer)) || { ext: 'bin' };
    const form = new FormData();
    form.append('files[]', buffer, { filename: `file.${ext}`, contentType: 'application/octet-stream' });

    const res = await fetch('https://qu.ax/upload.php', { method: 'POST', body: form });
    const json = await res.json();
    if (!json.success || !json.files || !json.files[0].url) throw new Error();
    return json.files[0].url;
}

/**
 * try if failed continue Uploading file to Telegra.ph
 */
async function telegraph(buffer) {
    const { ext, mime } = (await fileTypeFromBuffer(buffer)) || { ext: 'bin', mime: 'application/octet-stream' };
    const form = new FormData();
    form.append('file', buffer, { filename: `tmp.${ext}`, contentType: mime });

    const res = await fetch('https://telegra.ph/upload', { method: 'POST', body: form });
    const json = await res.json();
    if (!json[0] || !json[0].src) throw new Error();
    return 'https://telegra.ph' + json[0].src;
}

/**
 * @param {Buffer} buffer 
 * @returns {Promise<string>}
 */
async function tmpfiles(buffer) {
    const { ext, mime } = await fileTypeFromBuffer(buffer);
    let form = new FormData();
    form.append('file', buffer, { filename: `tmp.${ext}`, contentType: mime });

    let res = await fetch('https://tmpfiles.org/api/v1/upload', {
        method: 'POST',
        body: form
    });

    let json = await res.json();
    if (!json.data || !json.data.url) throw new Error();
    return json.data.url;
}