import fs from 'fs'
import path from 'path'
import didyoumean from 'didyoumean'
import similarity from 'similarity'

/* ================= CONFIG ================= */

const PLUGIN_DIR = './plugins'
const CACHE_TIME = 60 * 1000 // 1 menit

let CACHE = {
  time: 0,
  data: []
}

/* ================= SCAN PLUGIN ================= */

function scanPlugins(force = false) {
  const now = Date.now()

  if (!force && CACHE.data.length && now - CACHE.time < CACHE_TIME) {
    return CACHE.data
  }

  if (!fs.existsSync(PLUGIN_DIR)) return []

  const files = fs.readdirSync(PLUGIN_DIR)
  let result = []

  for (let file of files) {
    if (!file.endsWith('.js')) continue

    const filePath = path.join(PLUGIN_DIR, file)
    const content = fs.readFileSync(filePath, 'utf-8')

    // handler.command
    const cmdMatch = content.match(/handler\.command\s*=\s*([^\n;]+)/)
    if (!cmdMatch) continue

    let rawCmd = cmdMatch[1].trim()
    let commands = []

    try {
      if (rawCmd.startsWith('[')) {
        commands = eval(rawCmd)
      } else if (rawCmd.startsWith('/')) {
        let clean = rawCmd.replace(/^\/\^?|\$?\/[gimuy]*/g, '')
        commands = [clean]
      } else {
        commands = [rawCmd.replace(/['"`]/g, '')]
      }
    } catch {
      continue
    }

    // handler.help
    const helpMatch = content.match(/handler\.help\s*=\s*([^\n;]+)/)
    let help = []
    if (helpMatch) {
      try {
        help = eval(helpMatch[1])
      } catch {}
    }

    // handler.tags
    const tagMatch = content.match(/handler\.tags\s*=\s*([^\n;]+)/)
    let tags = []
    if (tagMatch) {
      try {
        tags = eval(tagMatch[1])
      } catch {}
    }

    result.push({
      file,
      commands: commands.map(v => v.toString()),
      help,
      tags
    })
  }

  CACHE = { time: now, data: result }
  return result
}

/* ================= SEARCH ================= */

function searchCommand(keyword) {
  const data = scanPlugins()
  return data.filter(v =>
    v.commands.some(cmd =>
      cmd.toLowerCase().includes(keyword.toLowerCase())
    )
  )
}

/* ================= HANDLER ================= */

let handler = async (m, { text, usedPrefix }) => {
  if (!text) return m.reply('Masukkan nama command')

  const plugins = scanPlugins()
  const allCommands = plugins.flatMap(v => v.commands)

  /* ===== AUTOCORRECT ===== */
  const mean = didyoumean(text, allCommands)
  const sim = mean ? similarity(text.toLowerCase(), mean.toLowerCase()) : 0
  const percent = Math.round(sim * 100)

  if (mean && text.toLowerCase() !== mean.toLowerCase() && percent >= 60) {
    return await m.conn.sendMessage(m.chat, {
      text:
`❓ *AutoCorrect Command*

✨ Command: *${usedPrefix + mean}*
📊 Kemiripan: *${percent}%*`,
      footer: '🤖 R_Dhimethicone - MD',
      buttons: [
        {
          buttonId: `${usedPrefix}${mean}`,
          buttonText: { displayText: `⚡ Jalankan ${usedPrefix + mean}` },
          type: 1
        }
      ],
      ai: true
    }, { quoted: m })
  }

  /* ===== SEARCH PLUGIN ===== */
  const found = searchCommand(text)
  if (!found.length) {
    return m.reply('❌ Command tidak ditemukan di plugin mana pun')
  }

  let buttons = []
  let body =
`🔍 *Scanner Command Plugin*

📌 Keyword: *${text}*
📦 Cache aktif

`

  found.forEach((v, i) => {
    body +=
`📂 ${v.file}
• Command: ${v.commands.join(', ')}
• Help: ${v.help.join(', ') || '-'}
• Tags: ${v.tags.join(', ') || '-'}\n\n`

    // 🔘 BUTTON BUKA PLUGIN
    buttons.push({
      buttonId: `.lihatplugins ${v.file}`,
      buttonText: { displayText: `📄 Buka ${v.file}` },
      type: 1
    })
  })

  await m.conn.sendMessage(m.chat, {
    text: body.trim(),
    footer: '🤖 R_Dhimethicone - MD',
    buttons: buttons.slice(0, 3), // limit button WA
    ai: true
  }, { quoted: global.msg_doc })
}

/* ================= METADATA ================= */

handler.help = ['cari']
handler.tags = ['file']
handler.command = /^cari$/i
handler.rowner = true

export default handler