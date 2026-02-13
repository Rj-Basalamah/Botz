import axios from 'axios'

export async function handler(m, { conn, args, usedPrefix, command }) {
  if (!args[0]) {
    return m.reply(`Contoh:\n${usedPrefix + command} https://videyli.com/xxxx`)
  }

  try {
    m.reply('⏳ Mengambil video...')

    const pageUrl = args[0]

    // 1️⃣ Ambil HTML halaman
    const { data: html } = await axios.get(pageUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0'
      }
    })

    // 2️⃣ Extract link mp4 dari source
    const match = html.match(/https?:\/\/[^"]+\.mp4[^"]*/)

    if (!match) {
      return m.reply('❌ Tidak ditemukan file video.')
    }

    const videoUrl = match[0]

    // 3️⃣ Download file video
    const response = await axios.get(videoUrl, {
      responseType: 'arraybuffer',
      headers: {
        'User-Agent': 'Mozilla/5.0'
      }
    })

    const buffer = Buffer.from(response.data)

    // 4️⃣ Kirim ke WhatsApp
    await conn.sendMessage(m.chat, {
      video: buffer,
      mimetype: 'video/mp4',
      caption: '✅ Nih videonya'
    }, { quoted: m })

  } catch (err) {
    console.log(err)
    m.reply('❌ Gagal mengambil video.')
  }
}

handler.help = ['videy <url>']
handler.tags = ['downloader']
handler.command = /^videy$/i

export default handler