let handler = async (m, { conn, text }) => {

    if (!text)
        throw `⚠️ Format:
.delcpf nomor`

    let number = text.replace(/[^0-9]/g, '') + '@s.whatsapp.net'

    let user = global.db.data.users[number]

    if (!user)
        return conn.replycpf(m.chat, "User tidak ditemukan", global.msg_cpf)

    user.usercpf = false
    user.admincpf = false

    await conn.replycpf(
        m.chat,
        `❌ Role CPF dihapus

👤 @${number.split('@')[0]}`,
        global.msg_cpf,
        { mentions: [number] }
    )
}

handler.help = ['delcpf <nomor>']
handler.tags = ['cylinder']
handler.command = /^delcpf$/i
handler.rowner = true

export default handler