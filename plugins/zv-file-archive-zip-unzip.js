import fs from 'fs'
import path from 'path'
import archiver from 'archiver'
import extract from 'extract-zip'

let handler = async (m, { conn, text, command }) => {
  await m.react('🕒')

  if (!text) throw `⚠️ Masukkan path file/folder.\n\nContoh:\n• .zip ./plugins\n• .unzip ./plugins.zip`

  let target = text.trim()

  if (!fs.existsSync(target)) {
    await m.react('⚠️')
    throw `⚠️ Path *${target}* tidak ditemukan.`
  }

  // === ZIP ===
  if (/^zip$/i.test(command)) {
    let stats = fs.lstatSync(target)
    let baseName = path.basename(target)
    let zipName = `${baseName}.zip`
    let zipPath = path.join(process.cwd(), zipName)

    let output = fs.createWriteStream(zipPath)
    let archive = archiver('zip', { zlib: { level: 9 } })
    archive.pipe(output)

    if (stats.isDirectory()) {
      archive.directory(target, baseName)
    } else if (stats.isFile()) {
      archive.file(target, { name: baseName })
    } else {
      throw `⚠️ Path tidak valid`
    }

    await archive.finalize()

    output.on('close', async () => {
      await m.react('✅')
      await conn.sendMessage(m.chat, {
        document: fs.readFileSync(zipPath),
        mimetype: 'application/zip',
        fileName: zipName,
        caption: `📦 Hasil zip dari *${target}*`
      }, { quoted: global.msg_doc , ai : true})

      fs.unlinkSync(zipPath) // hapus setelah terkirim
    })
  }

  // === UNZIP ===
  if (/^unzip$/i.test(command)) {
    if (path.extname(target).toLowerCase() !== '.zip') {
      throw `⚠️ File *${target}* bukan file zip.`
    }

    let dest = path.join(process.cwd(), path.basename(target, '.zip'))

    try {
      await extract(target, { dir: dest })
      await m.react('✅')

      // ambil isi folder hasil ekstrak
      let items = fs.readdirSync(dest)
      let folderRows = []
      let fileRows = []

      for (let f of items) {
        let fullPath = path.join(dest, f)
        if (fs.lstatSync(fullPath).isDirectory()) {
          folderRows.push({
            title: `📁 ${f}/`,
            description: `Buka folder ${f}`,
            rowId: `.fm ${fullPath}`
          })
        } else {
          fileRows.push({
            title: `📄 ${f}`,
            description: `Lihat file ${f}`,
            rowId: `.fm ${fullPath}`
          })
        }
      }

      let sections = []
      if (folderRows.length) sections.push({ title: "📂 Folder", rows: folderRows })
      if (fileRows.length) sections.push({ title: "📑 File", rows: fileRows })

      // kirim list isi folder hasil ekstrak
      await conn.sendMessage(m.chat, {
        text: `📂 File *${target}* berhasil diekstrak ke *${dest}*`,
        footer: '📦 File Manager',
        title: 'Isi folder hasil ekstrak:',
        buttonText: '📂 Lihat',
        sections
      }, { quoted: global.msg_location , ai : true})

    } catch (e) {
      await m.react('⚠️')
      throw `⚠️ Gagal ekstrak zip: ${e.message}`
    }
  }
}

handler.help = ['zip [path]', 'unzip [path.zip]']
handler.tags = ['file']
handler.command = /^(zip|unzip)$/i
handler.rowner = true

export default handler