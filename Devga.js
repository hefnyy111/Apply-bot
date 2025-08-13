

const { Client, Intents, Collection, MessageEmbed, MessageActionRow, MessageButton, MessageSelectMenu, MessageAttachment, TextInputComponent, Modal, Message, Interaction } = require('discord.js')

const client = new Client({ intents: 32767 })
const fs = require('fs')

const db = require('best.db')
fs.readdirSync('./Handler/').forEach(async Handler => require(`./Handler/${Handler}`)(client))

client.Çɱɗ = new Collection()
client.Çʍɗ = new Collection()
client.PREFIX = '=';
client.database = db;

setTimeout(async () => {
  if (!client || !client.user) {
    process.kill(1)
  }
}, 3 * 1000 * 60)

client.login(`MTIyNzMyOTcwNDczOTIxMzM4Mw.GUkw0D.2P46Dyd9b-SCRBe0RJyKUd9-_GML_JBEsEfaJM`)

const { Database } = require('st.db')
const st = new Database('Data/order-codes')
const st2 = new Database('Data/order-project')
const st3 = new Database('Data/order-bot')
const crd = new Database('Data/daily')


client.on('messageCreate', async Hefny => {
  if(Hefny.content.startsWith("seu_competition")) {
    const embed = new MessageEmbed()
    .setColor('#0051ff')
    .setTimestamp()
    .setTitle('𝐏𝐚𝐫𝐭𝐢𝐜𝐢𝐩𝐚𝐭𝐢𝐨𝐧 | المشاركة')
    .setDescription(`**> للمشاركه التلقائية والاليه في مسابقه صور قم بالضغط على الزر بالاسفل للعلم المشاركه اليه بالكامل بدون تدخل بشري.**`)
    .setImage(`https://cdn.discordapp.com/attachments/1347357475384463463/1366506673472147466/Nexus_Store_D37165D-1.gif?ex=6811dac3&is=68108943&hm=f3d9c2eea7df122cbecd51464f90f4d46d15df62f7d676e26aca91a97c0e91a0&`)

    Hefny.channel.send({embeds: [embed]})
  }
})