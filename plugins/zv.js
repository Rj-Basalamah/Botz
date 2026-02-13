import fs from 'fs'
import gtts from 'node-gtts'
import emotes from './zv-emote.js'
const tts = gtts('id')
let handler = m => m

// buat simpan connection per user
if (!global.db.data.users) global.db.data.users = {}

handler.all = async function (m) {
  try {
    if (!m.key) return

    // Auto read semua (pv, grup, status, channel)
    await this.readMessages([m.key]) 
    
    // ambil data user
    let user = global.db.data.users[m.sender] || {}
    let now = Date.now()
    let cooldown = 1000 * 30// 2 menit
    let sevenDays = 1000 * 60 * 60 * 24 * 7 // 7 hari

    // ====== PRIVATE CHAT ======
    if (m.chat && !m.isGroup && !m.key.remoteJid.endsWith('@broadcast')) {
      // cek sambutan
      if (!user.lastChat || (now - user.lastChat) > sevenDays) {
        let pushname = m.pushName || "Kak"
        const sambutan = `Halo kak ${pushname}, senang banget bisa ngobrol lagi! Ada yang bisa aku bantu hari ini? 😊

Ketik *.menu* untuk melihat menu dan pilih fitur yang kamu butuhkan! 💬`
        await this.sendMessage(m.chat, {
      image: fs.readFileSync('./media/umimira.jpg'),
      caption: sambutan,
      footer: '🤖 R_Dhimethicone - MD',
      buttons: [
        { buttonId: '.menu', buttonText: { displayText: ' ✨ MENU' }, type: 1 },
        { buttonId: '.produk', buttonText: { displayText: '🎏 PRODUK' }, type: 1 }
      ],
      headerType: 4,
      contextInfo: {
        externalAdReply: {
          title: 'RD Jevian Device',
          body: '✨ Auto Wellcome',
          thumbnailUrl: 'https://files.catbox.moe/wq8cb6.jpg',
          mediaType: 1,
          renderLargeThumbnail: true,
          sourceUrl: 'https://RoufJevianz.com/6282229352578'
        }
      },
      ai: true
    }, { quoted: global.msg_vn })
    await this.sendPresenceUpdate('paused', m.chat)
    await this.sendPresenceUpdate('recording', m.chat)
  try {
    await conn.sendFile(
      m.chat,
      './media/tes2.mp3',
      'menu.mp3',
      null,
      global.msg_chat,
      true,
      {
        type: 'audioMessage',
        ptt: true,
        seconds: 0,
        ai : true
      }
    )
  } catch {}

        //await this.sendMessage(m.chat, { text: sambutan, ai : true })
      }

      // update lastChat
      user.lastChat = now
      
      // cek cooldown reaction
      if (!user.lastReaction || (now - user.lastReaction) > cooldown) {
        let randomReact = emotes[Math.floor(Math.random() * emotes.length)]
        await this.sendMessage(m.chat, {
          react: {
            text: randomReact,
            key: m.key
          }
        })
        user.lastReaction = now
      }
    }

    // ====== GROUP CHAT ======
    if (m.isGroup) {
      user.lastGroupChat = now
    }

    // ====== STATUS ======
    if (m.chat === 'status@broadcast') {
      user.lastStatus = now
    }

    // ====== CHANNEL ======
    if (m.chat && m.chat.endsWith('@newsletter')) {
      user.lastChannel = now
    }

    // simpan kembali ke database
    global.db.data.users[m.sender] = user

  } catch (e) {
    console.error('Error auto read & random reaction + sambutan:', e)
  }
}

export default handler

