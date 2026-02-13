/*
AI GPT ONLINE (IMAGE READER)
Type : Plugin ESM
WM Scrape : https://whatsapp.com/channel/0029VakezCJDp2Q68C61RH2C
*/

import axios from 'axios'
import FormData from 'form-data'
import fetch from 'node-fetch'
import { fileTypeFromBuffer } from 'file-type'

async function gptOnlineVision(imageUrl) {
  const referer = 'https://gptonline.ai/id/chatgpt-online'

  const PROMPT = `
Ambil semua data pada kolom produk.
Urutkan sesuai urutan kemunculan dari atas ke bawah.
Gabungkan hasilnya menjadi satu baris teks dan pisahkan setiap produk menggunakan tanda |.
Jangan tambahkan teks lain, judul, atau penjelasan.
`

  try {
    const html = (await axios.get(referer)).data
    const attrs = {}
    const attrList = ['nonce', 'post-id', 'bot-id', 'url']

    for (const key of attrList) {
      const match = html.match(new RegExp(`data-${key}="([^"]+)"`))
      if (!match) throw new Error(`Attribute ${key} tidak ditemukan`)
      attrs[key] = match[1]
    }

    const form = new FormData()
    const clientId = 'sU' + Math.random().toString(36).slice(2, 10)

    form.append('_wpnonce', attrs['nonce'])
    form.append('post_id', attrs['post-id'])
    form.append('url', attrs['url'])
    form.append('action', 'wpaicg_chat_shortcode_message')
    form.append(
      'message',
      `${PROMPT}\n\nGambar:\n${imageUrl}`
    )
    form.append('bot_id', attrs['bot-id'])
    form.append('chatbot_identity', `custom_bot_${attrs['bot-id']}`)
    form.append(
      'wpaicg_chat_history',
      JSON.stringify([
        {
          role: 'user',
          content: `${PROMPT}\n\nGambar:\n${imageUrl}`
        }
      ])
    )
    form.append('wpaicg_chat_client_id', clientId)

    const res = await axios.post(
      'https://gptonline.ai/id/wp-admin/admin-ajax.php',
      form,
      {
        headers: {
          ...form.getHeaders(),
          Referer: referer,
          Origin: 'https://gptonline.ai',
          'User-Agent': 'Mozilla/5.0'
        }
      }
    )

    return res.data?.data || ''
  } catch (err) {
    throw err
  }
}

let handler = async (m, { conn, command, usedPrefix }) => {
  let q = m.quoted ? m.quoted : m
  let mime = (q.msg || q).mimetype || q.mediaType || ''

  if (!mime || !mime.startsWith('image/')) {
    throw `🚨 Kirim *gambar* dengan caption:\n${usedPrefix + command}`
  }

  m.reply('⏳ Membaca gambar...')

  let media = await q.download()
  let link = await uploadFile(media)
  if (!link) throw '❌ Gagal upload gambar'

  let result = await gptOnlineVision(link)

  m.reply(result.trim())
}

handler.help = ['gptimg']
handler.tags = ['ai']
handler.command = /^gptimg$/i
handler.limit = true
handler.register = true

export default handler

async function uploadFile(buffer) {
    const uploadServices = [catbox, pomf2, quAx, telegraph, tmpfiles];

    for (const upload of uploadServices) {
        try {
            return await upload(buffer);
        } catch (e) { }
    }
    throw new Error('Semua layanan gagal mengunggah file.');
}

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