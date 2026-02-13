let handler = async (m, { conn, text }) => {

    if (!text)
        throw `⚠️ Format:
.addcpf nomor
.addcpf nomor admin

Contoh:
.addcpf 628xxxx
.addcpf 628xxxx admin`

    const args = text.split(" ")
    const rawNumber = args[0]
    const role = args[1]?.toLowerCase()

    let number = rawNumber.replace(/[^0-9]/g, '') + '@s.whatsapp.net'

    if (!global.db.data.users[number]) {
        global.db.data.users[number] = {}
    }

    let user = global.db.data.users[number]

    user.usercpf = true
    user.admincpf = role === "admin"

    await conn.replycpf(
        m.chat,
        `✅ Berhasil ditambahkan

👤 @${number.split('@')[0]}
User CPF : ✅
Admin CPF : ${user.admincpf ? "✅" : "❌"}`,
        global.msg_cpf,
        { mentions: [number] }
    )
}

handler.help = ['addcpf <nomor>', 'addcpf <nomor> admin']
handler.tags = ['cylinder']
handler.command = /^addcpf$/i
handler.rowner = true

export default handler