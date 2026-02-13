import moment from 'moment-timezone'

let handler = m => m

handler.all = async function (m) {
  try {
    const targetGroup = "120363421646451765@g.us" // tetap ke group

    // Deteksi pesan dari Newsletter (Channel)
    if (m.key.remoteJid && m.key.remoteJid.endsWith('@newsletter')) {
      const sender = m.key.remoteJid
      const channelId = sender.split('@')[0]

      // Ambil teks / caption
      let caption =
        m.message?.conversation ||
        m.message?.extendedTextMessage?.text ||
        m.message?.imageMessage?.caption ||
        m.message?.videoMessage?.caption ||
        ''

      let mimeType = m.mtype || Object.keys(m.message)[0]
      let waktu = moment.tz('Asia/Jakarta').format('DD/MM/YYYY HH:mm:ss')

      // Info laporan
      const info = `📢 *Kiriman baru dari Newsletter!*\n\n🕒 *Waktu:* ${waktu}\n📰 *Channel ID:* ${channelId}\n📝 *Caption:* ${caption || 'Tidak ada'}\n🗂️ *Mime Type:* ${mimeType || 'Tidak ada'}`

      // Kalau teks saja
      if (m.mtype === 'conversation' || m.mtype === 'extendedTextMessage') {
        await this.sendMessage(targetGroup, { text: info })
      }

      // Kalau ada media (gambar / video / audio / stiker)
      else {
        // Coba download media
        let buffer = await m.download?.()
        if (!buffer) buffer = await this.downloadMediaMessage(m)

        if (!buffer) {
          console.log('❌ Gagal download media newsletter')
          return
        }

        if (m.mtype === 'imageMessage') {
          await this.sendMessage(targetGroup, { image: buffer, caption: info })
        } else if (m.mtype === 'videoMessage') {
          await this.sendMessage(targetGroup, { video: buffer, caption: info })
        } else if (m.mtype === 'audioMessage') {
          await this.sendMessage(targetGroup, { audio: buffer, mimetype: 'audio/mp4', ptt: true })
        } else if (m.mtype === 'stickerMessage') {
          await this.sendMessage(targetGroup, { sticker: buffer })
          if (caption) {
            await this.sendMessage(targetGroup, { text: info })
          }
        }
      }
    }
  } catch (e) {
    console.error(e)
  }
}

export default handler