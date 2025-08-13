const { Client, Intents, Collection, MessageEmbed, MessageActionRow, MessageButton, MessageSelectMenu, MessageAttachment, TextInputComponent, Modal, Message, Interaction } = require('discord.js')

/**
 * 
 * @param { import('discord.js').Client } Client 
 * @param { import('discord.js').Message } Message
 */

const embed_ticket = async Client => {
    Client.on('messageCreate', async Message => {
        if (Message.content.startsWith('ticket-o')) {
            Message.delete()
            const embed = new MessageEmbed()
                .setColor('#dfd3d3')
                .setDescription(`**Please select the order you want**`)
                .setImage(`https://media.discordapp.net/attachments/1153352266573688993/1227340055421517948/435703393_938279154462851_1347579764196334312_n.jpg?ex=66a350c0&is=66a1ff40&hm=858f668e3cbef827c5adc873ae0d6e2aae9db7ce9dc65040138aac4ed4fccba3&=&format=webp&width=1200&height=423`)

        const menu = new MessageActionRow()
        .addComponents(new MessageSelectMenu()
    .setCustomId('options')
.setPlaceholder('Select order')
     .setOptions([
        {
            label: 'bots',
            description: 'يمكنك شراء اي بوت من خلال الضغط هنا',
            emoji: '<:discotoolsxyzicon3:1227356126748872857>',
            value: 'bot'
        },{
            label: 'Project',
            description: 'يمكنك شراء بروجيكت بوت من خلال الضغط هنا',
            emoji: '<:discotoolsxyzicon1:1227355593476407417>',
            value: 'projec'
        }
     ]))

        Message.channel.send({embeds: [embed], components: [menu]})
        }
    })
}

module.exports = embed_ticket;