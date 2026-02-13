import ytSearch from 'yt-search'


let handler = async (m, { conn, text, command, usedPrefix }) => {

    // 🔎 SEARCH
    if (command === 'ytcari') {
        if (!text) return m.reply(`Contoh:\n${usedPrefix + command} dj remix`)

        m.reply('🔎 Mencari...')

        let search = await ytSearch(text)
        let videos = search.videos.slice(0, 15)

        if (!videos.length) return m.reply('Tidak ditemukan.')

        let sections = [{
            title: "Hasil Pencarian",
            rows: videos.map(v => ({
                title: v.title,
                description: `⏱ ${v.timestamp}`,
                rowId: `.yt ${v.url}`
            }))
        }]

        return conn.sendMessage(m.chat, {
            text: "Pilih video:",
            footer: "YouTube Search",
            buttonText: "Klik Disini",
            sections
        }, { quoted: m })
    }

    // 🎬 AMBIL INFO VIDEO
    if (command === 'yt') {
        if (!text) return m.reply('URL tidak ditemukan.')

        let url = text.trim()
        if (!ytdl.validateURL(url)) return m.reply('URL tidak valid.')

        let info = await ytdl.getInfo(url)
        let title = info.videoDetails.title
        let thumb = info.videoDetails.thumbnails.pop().url

        let buttons = [
            { buttonId: `.yta2 ${url}`, buttonText: { displayText: '🎵 Audio (MP3)' }, type: 1 },
            { buttonId: `.ytv2 ${url}`, buttonText: { displayText: '🎥 Video (360p)' }, type: 1 }
        ]

        return conn.sendMessage(m.chat, {
            image: { url: thumb },
            caption: `🎬 *${title}*\n\nPilih format download:`,
            buttons,
            headerType: 4
        }, { quoted: m })
    }
}

handler.command = /^(ytcari|yt|)$/i
export default handler