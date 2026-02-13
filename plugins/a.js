import axios from 'axios'
import { URL } from 'url'

const MAX_SIZE = 50 * 1024 * 1024 // 50MB limit

export async function handler(m, { conn, args, usedPrefix, command }) {
  if (!args[0]) {
    return m.reply(`Contoh:\n${usedPrefix + command} https://example.com/link`)
  }

  let inputUrl = args[0]

  try {
    m.reply('⏳ Mendeteksi link...')

    const parsed = new URL(inputUrl)
    const hostname = parsed.hostname.replace('www.', '')

    // =========================
    // 1️⃣ Direct File Detection
    // =========================
    let head = await axios.head(inputUrl).catch(() => null)

    if (head?.headers['content-type']) {
      const type = head.headers['content-type']

      if (type.includes('video') || type.includes('image')) {

        if (parseInt(head.headers['content-length']) > MAX_SIZE) {
          return m.reply('❌ File terlalu besar (max 50MB)')
        }

        const file = await axios.get(inputUrl, {
          responseType: 'arraybuffer'
        })

        return sendMedia(conn, m, Buffer.from(file.data), type)
      }
    }

    // =========================
    // 2️⃣ Special Case: Videy
    // =========================
    if (hostname.includes('videy')) {
      const { data: html } = await axios.get(inputUrl, {
        headers: { 'User-Agent': 'Mozilla/5.0' }
      })

      const match = html.match(/https?:\/\/[^"]+\.mp4[^"]*/)

      if (!match) return m.reply('❌ Video tidak ditemukan.')

      return downloadAndSend(conn, m, match[0], inputUrl)
    }

    // =========================
    // 3️⃣ Generic HTML Scraper
    // =========================
    const { data: html } = await axios.get(inputUrl, {
      headers: { 'User-Agent': 'Mozilla/5.0' }
    })

    let mediaUrl =
      html.match(/property="og:video"\s*content="([^"]+)"/)?.[1] ||
      html.match(/property="og:image"\s*content="([^"]+)"/)?.[1] ||
      html.match(/<source[^>]+src="([^"]+\.(mp4|jpg|png)[^"]*)"/)?.[1] ||
      html.match(/https?:\/\/[^"]+\.(mp4|jpg|png)[^"]*/)?.[0]

    if (!mediaUrl) {
      return m.reply('❌ Media tidak ditemukan atau tidak didukung.')
    }

    return downloadAndSend(conn, m, mediaUrl, inputUrl)

  } catch (err) {
    console.log(err)
    m.reply('❌ Gagal memproses link.')
  }
}

// =========================
// Helper: Download & Send
// =========================
async function downloadAndSend(conn, m, mediaUrl, referer) {

  const head = await axios.head(mediaUrl).catch(() => null)

  if (head?.headers['content-length'] > MAX_SIZE) {
    return m.reply('❌ File terlalu besar (max 50MB)')
  }

  const response = await axios.get(mediaUrl, {
    responseType: 'arraybuffer',
    headers: {
      'User-Agent': 'Mozilla/5.0',
      referer: referer
    }
  })

  const type = head?.headers['content-type'] || 'video/mp4'

  return sendMedia(conn, m, Buffer.from(response.data), type)
}

// =========================
// Helper: Send Media
// =========================
async function sendMedia(conn, m, buffer, type) {

  if (type.includes('image')) {
    return conn.sendMessage(m.chat, {
      image: buffer,
      caption: '✅ Berhasil diunduh'
    }, { quoted: m })
  }

  return conn.sendMessage(m.chat, {
    video: buffer,
    mimetype: 'video/mp4',
    caption: '✅ Berhasil diunduh'
  }, { quoted: m })
}

handler.help = ['autodl <url>']
handler.tags = ['downloader']
handler.command = /^autodl$/i

export default handler