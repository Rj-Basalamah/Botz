let handler = async (m, { conn }) => {

    const users = global.db.data.users

    let adminList = []
    let userList = []

    for (let jid in users) {

        if (users[jid].admincpf)
            adminList.push(`👮 @${jid.split('@')[0]}`)

        else if (users[jid].usercpf)
            userList.push(`👤 @${jid.split('@')[0]}`)
    }

    let teks = `📋 *DAFTAR CPF*

👮 *ADMIN CPF*
${adminList.length ? adminList.join("\n") : "-"}

👤 *USER CPF*
${userList.length ? userList.join("\n") : "-"}`

    conn.replycpf(
        m.chat,
        teks,
        global.msg_cpf,
        { mentions: [...adminList, ...userList].map(v => v.match(/\d+/)[0] + '@s.whatsapp.net') }
    )
}

handler.help = ['listcpf']
handler.tags = ['cylinder']
handler.command = /^listcpf$/i
handler.rowner = true

export default handler