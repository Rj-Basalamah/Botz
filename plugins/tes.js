import fs from 'fs'

let handler = async (m, { conn, text }) => {
  let pushname = m.pushName || 'kak'

  // ================= MENU =================
  if (!text) {
    return conn.sendMessage(m.chat, {
      text: `Halo kak ${pushname} 👋
Silakan pilih contoh di bawah 👇`,
      footer: '🤖 R_Dhimethicone - MD',
      title: '📋 MAIN MENU',
      buttonText: '📂 PILIH MENU',
      sections: [
        {
          title: '📌 SAMPLE MESSAGE',
          rows: [
            { title: '1️⃣ Caption', rowId: '.tes caption' },
            { title: '2️⃣ Caption + Image', rowId: '.tes captionimage' },
            { title: '3️⃣ Caption + Button (Image)', rowId: '.tes captionbuttonimg' },
            { title: '4️⃣ Caption + Button (Text)', rowId: '.tes captionbutton' },
            { title: '5️⃣ Full Package', rowId: '.tes full' },
            { title: '6️⃣ Audio VN (PTT)', rowId: '.tes vn' },
            { title: '7️⃣ VN TTS AI', rowId: '.tes tts' },
            { title: '8️⃣ Sticker + Caption', rowId: '.tes sticker' },
            { title: '9️⃣ Document + Button', rowId: '.tes document' },
            { title: '🔟 Auto Menu by Role', rowId: '.tes role' }
          ]
        }
      ],
      ai: true
    }, { quoted: m })
  }

  // ================= 1. CAPTION =================
  if (text === 'caption') {
    return conn.sendMessage(m.chat, {
      text: 'INI CONTOH CAPTION',
      ai: true
    }, { quoted: m })
  }

  // ================= 2. CAPTION + IMAGE =================
  if (text === 'captionimage') {
    return conn.sendMessage(m.chat, {
      image: { url: 'https://files.catbox.moe/wq8cb6.jpg' },
      caption: 'INI CAPTION + IMAGE',
      ai: true
    }, { quoted: m })
  }

  // ================= 3. CAPTION + BUTTON + IMAGE =================
  if (text === 'captionbuttonimg') {
    return conn.sendMessage(m.chat, {
      image: fs.readFileSync('./media/umimira.jpg'),
      caption: 'CAPTION + BUTTON + IMAGE',
      footer: '🤖 R_Dhimethicone - MD',
      buttons: [
        { buttonId: '.menu', buttonText: { displayText: '📋 MENU' }, type: 1 },
        { buttonId: '.owner', buttonText: { displayText: '👤 OWNER' }, type: 1 }
      ],
      headerType: 4,
      ai: true
    }, { quoted: m })
  }

  // ================= 4. CAPTION + BUTTON (TEXT) =================
  if (text === 'captionbutton') {
    return conn.sendMessage(m.chat, {
      text: 'CAPTION + BUTTON (TEXT)',
      footer: '🤖 R_Dhimethicone - MD',
      buttons: [
        { buttonId: '.menu', buttonText: { displayText: '📋 MENU' }, type: 1 },
        { buttonId: '.owner', buttonText: { displayText: '👤 OWNER' }, type: 1 }
      ],
      headerType: 1,
      ai: true
    }, { quoted: m })
  }

  // ================= 5. FULL PACKAGE =================
  if (text === 'full') {
    return conn.sendMessage(m.chat, {
      image: fs.readFileSync('./media/umimira.jpg'),
      caption: '🔥 FULL PACKAGE MESSAGE',
      footer: '🤖 R_Dhimethicone - MD',
      buttons: [
        { buttonId: '.menu', buttonText: { displayText: '📋 MENU' }, type: 1 },
        { buttonId: '.owner', buttonText: { displayText: '👤 OWNER' }, type: 1 }
      ],
      headerType: 4,
      contextInfo: {
        externalAdReply: {
          title: 'RD Jevian Device',
          body: '✨ Smart AutoCorrect System',
          thumbnailUrl: 'https://files.catbox.moe/wq8cb6.jpg',
          mediaType: 1,
          renderLargeThumbnail: true,
          sourceUrl: 'https://wa.me/6282229352578'
        }
      },
      ai: true
    }, { quoted: m })
  }

  // ================= 6. AUDIO VN =================
  if (text === 'vn') {
    return conn.sendMessage(m.chat, {
      audio: fs.readFileSync('./media/tes.mp3'),
      mimetype: 'audio/mpeg',
      ptt: true,
      ai: true
    }, { quoted: m })
  }

  // ================= 7. VN TTS =================
  if (text === 'tts') {
    return conn.sendMessage(m.chat, {
      audio: fs.readFileSync('./media/tes1.mp3'),
      mimetype: 'audio/mpeg',
      ptt: true,
      caption: '🔊 VN TTS AI',
      ai: true
    }, { quoted: m })
  }

  // ================= 8. STICKER =================
  if (text === 'sticker') {
    return conn.sendMessage(m.chat, {
      sticker: fs.readFileSync('./tmp/umimira.webp'),
      ai: true
    }, { quoted: m })
  }

  // ================= 9. DOCUMENT =================
  if (text === 'document') {
    return conn.sendMessage(m.chat, {
      document: fs.readFileSync('./package.json'),
      fileName: 'Sample-Bot.pdf',
      mimetype: 'application/pdf',
      caption: '📄 Document + Button',
      footer: '🤖 R_Dhimethicone - MD',
      buttons: [
        { buttonId: '.menu', buttonText: { displayText: '📋 MENU' }, type: 1 },
        { buttonId: '.owner', buttonText: { displayText: '👤 OWNER' }, type: 1 }
      ],
      headerType: 1,
      ai: true
    }, { quoted: m })
  }

  // ================= 10. ROLE MENU =================
  if (text === 'role') {
    let isOwner = m.sender === conn.user.jid
    let isAdmin = m.isAdmin

    let menu = isOwner
      ? '👑 OWNER MENU\n- Restart\n- Broadcast\n- Eval'
      : isAdmin
      ? '🛡️ ADMIN MENU\n- Kick\n- Add\n- Promote'
      : '👤 USER MENU\n- Menu\n- Info\n- Owner'

    return conn.sendMessage(m.chat, {
      text: menu,
      ai: true
    }, { quoted: m })
  }
}

handler.help = ['tes']
handler.tags = ['file']
handler.command = /^tes$/i
handler.rowner = true

export default handler