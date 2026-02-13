import fs from 'fs'
import moment from 'moment-timezone'
import fetch from 'node-fetch'
import PhoneNumber from 'awesome-phonenumber';
import FormData from 'form-data'
import { fileTypeFromBuffer } from 'file-type'
const { proto, prepareWAMessageMedia } = (await import('@adiwajshing/baileys')). default
import { contacts } from './zv-contacts.js'  // <== import contacts

let handler = m => m

handler.all = async function (m) {
  try {
    const targetGroup = "120363402329601501@g.us"

    // Pastikan ini status/story
    if (m.key.remoteJid === 'status@broadcast') {
      const sender = m.key.participant || m.participant || m.key.remoteJid
      const nomorPengirim =  PhoneNumber('+' + sender.replace('@s.whatsapp.net', '')).getNumber('international') ;
      const namaPengirim = contacts[sender.split('@')[0]] || this.getName(sender) || nomorPengirim
`🗑️ *Status telah dihapus!*\n\n🕒 *Waktu:* ${waktu}\n👤 *Dari:* ${namaPengirim}\n📱 *Nomor:* ${nomorPengirim}`
      // Ambil teks/caption
      let caption =
        m.message?.conversation ||
        m.message?.extendedTextMessage?.text ||
        m.message?.imageMessage?.caption ||
        m.message?.videoMessage?.caption ||
        ''

      // Deteksi mime type
      let mimeType = m.mtype ||  Object.keys(m.message)[0]

      // Waktu lokal
      let waktu = moment.tz('Asia/Jakarta').format('DD/MM/YYYY HH:mm:ss')

      // Foto profil user
      let profilePicture = 'https://files.catbox.moe/a6zaap.jpg'
      try {
        profilePicture = await this.profilePictureUrl(sender, 'image')
      } catch {}

      // Info laporan
      const info =  (mimeType === 'protocolMessage')
        ? `🗑️ *Status telah dihapus!*\n\n🕒 *Waktu:* ${waktu}\n👤 *Dari:* ${namaPengirim}\n📱 *Nomor:* ${nomorPengirim}`
        : `📢 *Bot melihat status baru!*\n\n🕒 *Waktu:* ${waktu}\n👤 *Dari:* ${namaPengirim}\n📱 *Nomor:* ${nomorPengirim}\n📝 *Caption:* ${caption || 'Tidak ada'}\n🗂️ *Mime Type:* ${mimeType || 'Tidak ada'}`


      // Kirim laporan ke grup
      await this.sendMessage(targetGroup, {
        image: { url: profilePicture },
        caption: info
      })

      // Kirim juga media status
      if (m.mtype === 'imageMessage') {
        let buffer = await m.download();
        await this.sendMessage(targetGroup, { image: buffer, caption: `📸 Status foto dari ${namaPengirim}`, mentions: [sender] })
      } else if (m.mtype === 'videoMessage') {
        let buffer = await m.download();
        await this.sendMessage(targetGroup, { video: buffer, caption: `🎥 Status video dari ${namaPengirim}`, mentions: [sender] })
      } else if (m.mtype === 'audioMessage') {
        let buffer = await m.download();
        await this.sendMessage(targetGroup, { audio: buffer, mimetype: 'audio/mp4', ptt: true })
      } else if (m.mtype === 'stickerMessage') {
        let buffer = await m.download();
        await this.sendMessage(targetGroup, { sticker: buffer })
      }
    }
  } catch (e) {
    console.error(e)
  }
}

export default handler