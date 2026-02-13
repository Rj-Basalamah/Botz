let handler = async (m, { conn, command, text }) => {
	
    if (!text) return conn.reply(m.chat, '• *Contoh :* .cekkhodam Hilman', msg_contact,  {ai : true}  )

  conn.reply(m.chat, `
╭━━━━°「 *khodamnya ${text}* 」°
┊• jenis : ${text}
┃• queode : ${m.chat}
╰═┅═━––––––๑
`.trim(), msg_sticker, {ai : true} )
}
handler.help = ['jajal *<name>*']
handler.tags = ['fun']
handler.command = /^jajal$/i

export default handler

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)]
}