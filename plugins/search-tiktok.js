import fetch from 'node-fetch'

let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) {
    return m.reply(
      `Masukkan kata kunci pencarian TikTok!\n\n` +
      `Contoh:\n${usedPrefix + command} ryo yamada edit\n` +
      `Contoh multi:\n${usedPrefix + command} ryo yamada edit -3`
    )
  }

  await m.reply('🚩 wait..')

  let jumlah = 1
  let query = text.trim()

  const match = text.match(/-(\d+)$/)
  if (match) {
    jumlah = parseInt(match[1])
    query = text.replace(/-\d+$/, '').trim()
    if (jumlah < 1) jumlah = 1
    if (jumlah > 10) jumlah = 10
  }

  try {
    const url = `https://api-faa.my.id/faa/tiktok-search?q=${encodeURIComponent(query)}`
    const res = await fetch(url)
    const json = await res.json()

    if (!json.status || !json.result || json.result.length === 0)
      return m.reply('Tidak ada hasil ditemukan.')

    const results = json.result.slice(0, jumlah)

    for (let vid of results) {
      const videoUrl = vid.url_nowm
      const title = vid.title || '-'
      const author = vid.author?.username || vid.author?.nickname || '-'
      const cover = vid.cover

      const caption =
`🎬 TikTok Search Result
📌 Judul: ${title}
👤 Author: ${author}
⏱️ Durasi: ${vid.duration}
🌍 Negara: ${vid.region}

Query: ${query}
`

      await conn.sendFile(
        m.chat,
        videoUrl,
        'tiktok.mp4',
        caption,
        m,
        false,
        { thumbnail: cover }
      )
    }

  } catch (e) {
    console.error(e)
    m.reply('Gagal mengambil data dari API TikTok Search.')
  }
}

handler.help = ['ttsearch <query>', 'tiktoksearch <query>']
handler.tags = ['downloader']
handler.command = /^(ttsearch|tiktoksearch)$/i
handler.limit = true

export default handler