let handler = async (m, { conn }) => {

    // Ambil semua plugin
    const plugins = Object.values(global.plugins || {})

    // Filter yang punya tag "cylinder"
    const cylinderPlugins = plugins.filter(p =>
        p.tags && p.tags.includes("cylinder")
    )

    if (!cylinderPlugins.length)
        return m.replycpf("Menu cylinder belum tersedia")

    let teks = `🛠 MENU CYLINDER\n\n`

    for (let plugin of cylinderPlugins) {
        if (!plugin.help) continue

        for (let help of plugin.help) {
            teks += `• ${help}\n`
        }
    }

    teks += `\nKetik salah satu command di atas`

    await conn.sendMessage(m.chat, {
        text: teks,
        footer: "Cylinder Management System",
        buttons: [
            {
                buttonId: ".warning",
                buttonText: { displayText: "⚠ Warning" },
                type: 1
            },
            {
                buttonId: ".top",
                buttonText: { displayText: "🏆 Top Run" },
                type: 1 
            }
        ],
        headerType: 1
    }, { quoted: global.msg_cpf})
}

handler.help = ["menucyl"]
handler.tags = ["cylinder"]
handler.command = /^menucyl$/i
handler.usercpf = true
export default handler