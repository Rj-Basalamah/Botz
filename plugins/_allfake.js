import fs from 'fs'
import moment from 'moment-timezone'
const fallbackThumb = "https://eiiuzfmbewjlwfjz.public.blob.vercel-storage.com/YnU5WMiCgO_file.jpeg"
import PhoneNumber from 'awesome-phonenumber';

let handler = m => m

handler.all = async function (m) {
  global.wm = '𝓡𝓸𝓾𝓯҂𝓙𝓮𝓿𝓲𝓪𝓷⍀'
  let thumb = await loadThumbnail('./media/images.png')
  let cpf = await loadThumbnail('./media/cpf.png')
  let pesanNomor = "13135550002@s.whatsapp.net"
  let pesanFake = `𝑴𝒖𝒍𝒊𝒂 𝒅𝒆𝒏𝒈𝒂𝒏 𝑴𝒂𝒏𝒉𝒂𝒋 𝑺𝒂𝒍𝒂𝒇 \n${m.text}` 
  const _name = m.pushName || "No Name"
  const sender = PhoneNumber('+' + m.sender.replace('@s.whatsapp.net', '')).getNumber('international');

    // === Thumbnail Loader ===
  /*  let thumb
  try {
    thumb = fs.readFileSync('./thumbnail.jpg')
  } catch (e) {
    thumb = await (await fetch("https://files.catbox.moe/wq8cb6.jpg")).buffer()
  }*/

    // === AdReply BARU SESUAI PERMINTAAN ===
    global.adReply = {
    contextInfo: {
      forwardingScore: 999,
      isForwarded: true,
      forwardedNewsletterMessageInfo: {
        newsletterName: `「 Rj • Bot 」  ™⸙─────═❍➛☜ッ𝓡𝓸𝓾𝓯҂𝓙𝓮𝓿𝓲𝓪𝓷⍀`,
        newsletterJid: "120363420123165871@newsletter"
      },
      externalAdReply: {
        title: `☜ッ𝓡𝓸𝓾𝓯҂𝓙𝓮𝓿𝓲𝓪𝓷⍀™⸙  ᴍᴜʟᴛɪ ᴅᴇᴠɪᴄᴇ`,
        body: `${momentGreeting()}`,
        //previewType: "PHOTO",
        //thumbnail: thumb
        thumbnailUrl :"https://files.catbox.moe/wq8cb6.jpg",
        mediaType : 1,
        renderLargeThumbnail : true,
        sourceUrl : "https://www.RoufJevian.com/armanhajsalaf"
        
      }
    }
  }
  
  global.adReply_bot = {
    contextInfo: {
      forwardingScore: 999,
      isForwarded: true,
      forwardedNewsletterMessageInfo: {
        newsletterName: `「 Rj • Bot 」  ™⸙─────═❍➛☜ッ𝓡𝓸𝓾𝓯҂𝓙𝓮𝓿𝓲𝓪𝓷⍀`,
        newsletterJid: "120363420123165871@newsletter"
      },
      externalAdReply: {
        title: `☜ッ𝓡𝓸𝓾𝓯҂𝓙𝓮𝓿𝓲𝓪𝓷⍀™⸙  ᴍᴜʟᴛɪ ᴅᴇᴠɪᴄᴇ`,
        body: `${momentGreeting()}`,
        //previewType: "PHOTO",
        //thumbnail: thumb
        thumbnailUrl :"https://files.catbox.moe/xniz2u.jpg",
        mediaType : 1,
        renderLargeThumbnail : true,
        sourceUrl : "https://www.RoufJevian.com/armanhajsalaf"
        
      }
    }
  }
    

    // === fkontak ===
    global.fkontak = {
        key: {
            fromMe: false,
            participant: `0@s.whatsapp.net`
        },
        message: {
            contactMessage: {
                displayName: global.wm,
                vcard: `BEGIN:VCARD\nVERSION:3.0\nN:XL;${wm},;;;\nFN:${wm}\nitem1.TEL;waid=${m.sender.split('@')[0]}:${m.sender.split('@')[0]}\nitem1.X-ABLabel:Ponsel\nEND:VCARD`,
                jpegThumbnail: thumb,
            }
        }
    }

    // === Fake VN ===
    global.fvn = {
        key: {
            fromMe: false,
            participant: `0@s.whatsapp.net`
        },
        message: {
            audioMessage: {
                mimetype: "audio/ogg; codecs=opus",
                seconds: "999999",
                ptt: true
            }
        }
    }

    // === Fake Text ===
    global.ftextt = {
        key: {
            fromMe: false,
            participant: `0@s.whatsapp.net`
        },
        message: {
            extendedTextMessage: {
                text: wm,
                title: wm,
                jpegThumbnail: thumb
            }
        }
    }

    // === Fake Gif ===
    global.fgif = {
        key: {
            fromMe: false,
            participant: `0@s.whatsapp.net`
        },
        message: {
            videoMessage: {
                title: wm,
                h: "Hmm",
                seconds: "999",
                gifPlayback: true,
                caption: wm,
                jpegThumbnail: thumb
            }
        }
    }

    // === Fake Toko ===
    global.ftoko = {
        key: {
            fromMe: false,
            participant: `0@s.whatsapp.net`
        },
        message: {
            productMessage: {
                product: {
                    productImage: {
                        mimetype: "image/jpeg",
                        jpegThumbnail: thumb
                    },
                    title: wm,
                    description: "Simple Bot Esm",
                    currencyCode: "IDR",
                    priceAmount1000: "20000000",
                    retailerId: "R_dhimethicone",
                    productImageCount: 1
                },
                businessOwnerJid: `0@s.whatsapp.net`
            }
        }
    }

    // === Fake Document ===
    global.fdocs = {
        key: { participant: '0@s.whatsapp.net' },
        message: {
            documentMessage: {
                title: wm,
                jpegThumbnail: thumb
            }
        }
    }

    // === Fake Group Invite ===
    global.fgclink = {
        key: {
            fromMe: false,
            participant: "0@s.whatsapp.net",
        },
        message: {
            groupInviteMessage: {
                groupJid: "628xxx-xxx@g.us",
                inviteCode: "null",
                groupName: "Rj Community",
                caption: wm,
                jpegThumbnail: thumb
            }
        }
    }
    
   // Fake quoted dari Channel
  global.msg_saluran = {
    key: {
      fromMe: false,
      participant: "13135550002@s.whatsapp.net",
      remoteJid: "status@broadcast"
    },
    message: {
      newsletterAdminInviteMessage: {
        newsletterJid: "120363420123165871@newsletter",
        newsletterName: "Fake Channel Bot",
        jpegThumbnail: thumb,
        caption: m.text || "Tidak ada caption"
      }
    }
  }

  // Fake quoted dari Image
  global.msg_image = {
    key: {
      fromMe: false,
      participant:pesanNomor,
      remoteJid: "status@broadcast"
    },
    message: {
      imageMessage: {
        mimetype: "image/jpeg",
        caption: pesanFake || "Fake caption gambar",
        jpegThumbnail: thumb
      }
    }
  }

  // Fake quoted dari Video
  global.msg_video = {
    key: {
      fromMe: false,
      participant:pesanNomor,
      remoteJid: "status@broadcast"
    },
    message: {
      videoMessage: {
        mimetype: "video/mp4",
        caption: pesanFake || "Fake caption video",
        jpegThumbnail: thumb
      }
    }
  }

  // Fake quoted dari Voice Note (PTT / VN)
  global.msg_vn = {
    key: {
      fromMe: false,
      participant: pesanNomor,
      remoteJid: "status@broadcast"
    },
    message: {
      audioMessage: {
        mimetype: "audio/ogg; codecs=opus",
        seconds: 86399,
        ptt: true // tandanya voice note
      }
    }
  }

  // Fake quoted dari Chat biasa
  global.msg_chat = {
    key: {
      fromMe: false,
      participant:pesanNomor,
      remoteJid: "status@broadcast"
    },
    message: {
      conversation: `👤 *${_name}*\n📞 *${sender}*` || "Ini fake chat palsu 💬"
    }
  }

  // Fake quoted dari Audio (bukan VN)
  global.msg_audio = {
    key: {
      fromMe: false,
      participant:pesanNomor,
      remoteJid: "status@broadcast"
    },
    message: {
      audioMessage: {
        mimetype: "audio/mpeg",
        seconds: 86399,
        ptt: false
      }
    }
  }

  // Fake quoted dari Document
  global.msg_doc = {
    key: {
      fromMe: false,
      participant: pesanNomor,
      remoteJid: "status@broadcast"
    },
    message: {
      documentMessage: {
        title: "Fake Document",
        fileName: pesanFake || "file_palsu.pdf",
        mimetype: "application/pdf",
        fileLength: 123456,
        pageCount: 1
      }
    }
  }

  // Fake quoted dari Sticker
  global.msg_sticker = {
    key: {
      fromMe: false,
      participant: pesanNomor,
      remoteJid: "status@broadcast"
    },
    message: {
      stickerMessage: {
        mimetype: "image/webp",
        isAnimated: false, // kalau mau animasi ubah ke true
        fileLength: 12345, // angka dummy
        pngThumbnail: thumb // ikut biar tampil thumbnail

      }
    }
  }
  
  global.msg_cpf = {
  key: {
    fromMe: false,
    participant: pesanNomor,
    remoteJid: "status@broadcast"
  },
  message: {
    locationMessage: {
      degreesLatitude: -6.200000,   // contoh: Jakarta
      degreesLongitude: 106.816666, // contoh: Jakarta
      name: "𝐏𝐓 𝐂𝐚𝐡𝐚𝐲𝐚 𝐏𝐫𝐢𝐦𝐚 𝐅𝐥𝐞𝐱𝐢𝐛𝐥𝐞\n𝙂𝙪𝙙𝙖𝙣𝙜 𝘾𝙮𝙡𝙞𝙣𝙙𝙚𝙧 🔎" || "Monas, Jakarta",
      address: "Jl. Medan Merdeka Utara, Gambir, Jakarta Pusat",
      caption: "Fake lokasi 📍",
      jpegThumbnail: cpf // thumbnail biar lebih real
    }
  }
}
  global.msg_location = {
  key: {
    fromMe: false,
    participant: pesanNomor,
    remoteJid: "status@broadcast"
  },
  message: {
    locationMessage: {
      degreesLatitude: -6.200000,   // contoh: Jakarta
      degreesLongitude: 106.816666, // contoh: Jakarta
      name: pesanFake || "Monas, Jakarta",
      address: "Jl. Medan Merdeka Utara, Gambir, Jakarta Pusat",
      caption: "Fake lokasi 📍",
      jpegThumbnail: thumb // thumbnail biar lebih real
    }
  }
}
global.msg_contact = {
  key: {
    fromMe: false,
    participant: pesanNomor,
    remoteJid: "status@broadcast"
  },
  message: {
    contactMessage: {
      displayName: pesanFake || "Rauf Bot",
      vcard: `BEGIN:VCARD
VERSION:3.0
N:Bot;Rauf;;;
FN:Rauf Bot
item1.TEL;waid=13135550002:+1 313-3555-002
item1.X-ABLabel:WhatsApp
END:VCARD`,
      jpegThumbnail: thumb // opsional biar ada foto profil kecil
    }
  }
}

}

export default handler


// === Greeting Function ===
function momentGreeting() {
    const hour = moment.tz('Asia/Jakarta').hour()
    if (hour >= 18) return 'Konbanwa🍃'
    if (hour >= 15) return 'Konnichiwa🌾'
    if (hour > 10) return 'Konnichiwa🍂'
    if (hour >= 4) return 'Ohayou Gozaimasu🌿'
    return 'Oyasuminasai🪷'
}


// --- Helper function ---
async function loadThumbnail(foto) {
  try {
    return fs.readFileSync(foto)
  } catch (e) {
    return await getBufferFromUrl("https://files.catbox.moe/xwcbrg.jpg")
  }
}

async function getBufferFromUrl(url) {
  const res = await axios.get(url, { responseType: "arraybuffer" })
  return Buffer.from(res.data, "binary")
}