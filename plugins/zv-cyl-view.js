import cylinderDB from '../database/cylinder.db.js'

let handler = async (m, { args, usedPrefix, command }) => {
  let text = args.join(' ')
  if (!text) {
    return m.reply(
      `❌ Masukkan nama cylinder atau plant code\n\n` +
      `Contoh:\n` +
      `${usedPrefix + command} fengli\n` +
      `${usedPrefix + command} S14.B30.R0`
    )
  }

  let key = text.toLowerCase()
  let hasil = []

  for (let area in cylinderDB) {
    for (let item of cylinderDB[area]) {
      let cocok = false

      for (let v of Object.values(item)) {
        if (
          typeof v === 'string' &&
          v.toLowerCase().includes(key)
        ) {
          cocok = true
          break
        }
      }

      if (cocok) hasil.push({ area, ...item })
    }
  }

  if (!hasil.length) {
    return m.reply('❌ Data cylinder tidak ditemukan')
  }

  let teks = hasil.map((data, i) => {
    let baris = Object.entries(data).map(([k, v]) => {
      let label = k
        .replace(/_/g, ' ')
        .replace(/\b\w/g, c => c.toUpperCase())
      return `• ${label}: ${v || '-'}`
    }).join('\n')

    return `🔹 *HASIL ${i + 1}*\n${baris}`
  }).join('\n\n')

  m.reply(teks)
}

handler.help = ['cyl1 <kata kunci>']
handler.tags = ['database']
handler.command = ['cyl1', 'cylinder1']

export default handler