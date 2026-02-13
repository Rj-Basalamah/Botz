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
    for (let v of cylinderDB[area]) {
      if (
        v.nama_cylinder?.toLowerCase().includes(key) ||
        v.plant_code_1?.toLowerCase().includes(key) ||
        v.plant_code_2?.toLowerCase().includes(key) ||
        v.code_cyl?.toLowerCase().includes(key)
      ) {
        hasil.push({ area, ...v })
      }
    }
  }

  if (!hasil.length) {
    return m.reply('❌ Data cylinder tidak ditemukan')
  }

  let teks = hasil.map((v, i) => `
🔹 *HASIL ${i + 1}*
📍 Area : ${v.area}
📛 Nama : ${v.nama_cylinder}
🏷 Plant: ${v.plant_code_1}${v.plant_code_2 ? ' / ' + v.plant_code_2 : ''}
🔢 Code : ${v.code_cyl}
🏭 Maker: ${v.cyl_maker}
🎨 Warna: ${v.warna}
📦 Qty  : ${v.jml}
`).join('\n')

  m.reply(teks.trim())
}

/* ====== WAJIB UNTUK MD ====== */
handler.help = ['cyl <nama|plantcode>']
handler.tags = ['database']
handler.command = ['cyl2', 'cylinder2']

export default handler