import fs from 'fs'

let handler = async (m, { conn }) => {
  let name = conn.getName(m.sender)

  // Auto greeting WIB
  let hour = new Date().getHours() + 7
  if (hour >= 24) hour -= 24
  let greeting = 'Selamat malam'
  if (hour >= 4 && hour < 11) greeting = 'Selamat pagi'
  else if (hour >= 11 && hour < 15) greeting = 'Selamat siang'
  else if (hour >= 15 && hour < 18) greeting = 'Selamat sore'

  let caption = `
${greeting}, *${name}!*
Berikut informasi mengenai bot ini:

┏━━  *BOT INFORMATION*  ━━┓
┃ *✨Bot name:* 𝓡𝓸𝓾𝓯҂𝓙𝓮𝓿𝓲𝓪𝓷
┃ *👑Creator:* Rjevian
┃ *⚙️Version:* 6.0.0
┃ *📦Type:* Plugins ESM
┗━━━━━━━━━━━━━━━━━━━━┛

Silakan pilih menu di bawah atau ketik perintah langsung.
`.trim()

  // Kirim pesan dengan gambar & tombol
  await conn.sendMessage(m.chat, {
    image: fs.readFileSync('./media/ryo2.jpg'),
    caption,
    footer: '☜ッ𝓡𝓸𝓾𝓯҂𝓙𝓮𝓿𝓲𝓪𝓷⍀™ - MD',
    buttons: [{
      buttonId: 'action',
    buttonText: { displayText: 'ini pesan interactiveMeta' },
    type: 4,
    nativeFlowInfo: {
        name: 'single_select',
        paramsJson: JSON.stringify({
          title: 'Select This Menu',
          sections: [
            {
              title: 'Select This Menu',
              highlight_label: 'Recommended',
              rows: [
                {
                  title: 'ALL MENU',
                  rowId: '.allmenu'
                },                
                {
                  title: 'MENU PRODUK',
                  rowId: '.listprem'
                },                
                {
                  title: 'DOWNLOAD MENU',
                  rowId: '.downloadmenu'
                  },                
                {
                  title: 'SEARCH MENU',
                  rowId: '.searchmenu'
                },                
                {
                  title: 'GROUP MENU',
                  rowId: '.groupmenu'
                  },                
                {
                  title: 'CPANEL MENU',
                  rowId: '.panelmenu'
                },                
                {
                  title: 'STORE MENU',
                  rowId: '.storemenu'
                  },                
                {
                  title: 'TOOLS MENU',
                  rowId: '.toolsmenu'
                },                
                {
                  title: 'CONVERT MENU',
                  rowId: '.convertmenu'
                  },                
                {
                title: 'GAME MENU',
                  rowId: '.gamemenu'
                  },                
                {
                  title: 'FUN MENU',
                  rowId: '.funmenu'
                },                
                {
                  title: 'ANIME MENU',
                  rowId: '.randomanimemenu'
                  },                
                {
                  title: 'OTHER MENU',
                  rowId: '.othermenu'
                }
              ]
            }
          ]
        })
      }
    },
      { buttonId: '.allmenu', buttonText: { displayText: '✨ All Menu' }, type: 1 },
      { buttonId: '.owner', buttonText: { displayText: '👤 Owner' }, type: 1 },
      { buttonId: '.sc', buttonText: { displayText: '📜 Script' }, type: 1 }
    ],
    headerType: 4,
    mentions: [m.sender],
    contextInfo: {
      externalAdReply: {
        title: '☜ッ𝓡𝓸𝓾𝓯҂𝓙𝓮𝓿𝓲𝓪𝓷⍀™  WhatsApp Bot',
        body: 'Multifungsi',
        thumbnail: fs.readFileSync('./media/ryo1.jpg'),
        sourceUrl: 'https://github.com/Rj_Basalamah',
        mediaType: 1,
        renderLargerThumbnail: true
      }
    },ai : true
  }, { quoted: global.msg_image })

  // Kirim voice note lokal
  try {
    await conn.sendFile(
      m.chat,
      './media/tes2.mp3',
      'menu.mp3',
      null,
      m,
      true,
      {
        type: 'audioMessage',
        ptt: true,
        seconds: 0,
        ai : true
      }
    )
  } catch {}
}

handler.help = ['menu']
handler.tags = ['main']
handler.command = /^menu$/i

export default handler