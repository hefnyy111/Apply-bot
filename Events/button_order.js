const { Client, Intents, Collection, MessageEmbed, MessageActionRow, MessageButton, MessageSelectMenu, MessageAttachment } = require('discord.js')

const { Modal, showModal, TextInputComponent } = require('discord-modals')
const db = require('pro.db')

/**
 * @param { import('discord.js').Client } Client 
 * @param { import('discord.js').ButtonInteraction } Interaction 
 */

const button_order = async (Client, Interaction, args) => {
    switch (Interaction.customId) {
        ////////////////// close
        case 'close-code': {
            if (!Interaction.member.permissions.has('MANAGE_ROLES')) return Interaction.reply({
                embeds: [new MessageEmbed().setColor('RED').setDescription(`**Error**
            
You're not from the technical support team.`)
                    .setTimestamp()], ephemeral: true
            })
            if (Interaction.channel.name.startsWith('closed-')) return Interaction.reply({ content: `__Warning__: **The ticket is already closed**`, ephemeral: true })

            const embed = new MessageEmbed()
                .setColor('#dfd3d3')
                .setDescription(`**Are you sure you would like to close this ticket?**`)
            const menu1 = new MessageActionRow()
                .addComponents(new MessageSelectMenu().setCustomId('optionn').setPlaceholder('Select option')
                    .setOptions([
                        {
                            label: 'Yes',
                            value: 'yess'
                        }, {
                            label: 'No',
                            value: 'noo'
                        }
                    ]))

            Interaction.reply({ embeds: [embed], components: [menu1] })
        }
            break;
        //
        case 'open_code': {
            await Interaction.deferUpdate()
            Interaction.message.delete()
            const embd = new MessageEmbed().setColor('#dfd3d3').setDescription(`Ticket opened by: ${Interaction.user}`)
            await Interaction.channel.permissionOverwrites.edit(db.get(`Ticket__${Interaction.guild.id}`).UserTicket, {
                VIEW_CHANNEL: true,
                SEND_MESSAGES: true
            })
            Interaction.channel.setName(`order-${db.get(`Ticket__${Interaction.guild.id}`).TicketCount}`)
            Interaction.channel.setParent(`1227258730106851459`)
            db.set(`Ticket__${Interaction.user.id}`, Interaction.channel.id);

            Interaction.channel.send({ embeds: [embd] })
        }
            break;
        //
        case 'delete_code': {
            await Interaction.deferUpdate().catch(() => { })
            const Deletee = new MessageEmbed().setColor('#dfd3d3').setDescription(`> Ticket Will Be Deleted In A Few Seconds`)
            Interaction.channel.send({ embeds: [Deletee] })
            setTimeout(() => {
                Interaction.channel.delete()
            }, 3000)
        }
            break;
        //
        case 'trans_code': {
            const discordTranscripts = require('discord-html-transcripts')
            const channel = Interaction.channel;


            const attachment = await discordTranscripts.createTranscript(channel);

            channel.send({
                files: [attachment],
            }).then((Msg) => {
                console.log(`${Msg.attachments.first().proxyURL}`)
            })

            Interaction.reply({ content: `**Done Send Transcript**`, ephemeral: true })
        }
            break;
        //
        case 'claim-code': {
            if (!Interaction.member.permissions.has('MANAGE_ROLES')) return Interaction.reply({ content: `You're not from the technical support team.`, ephemeral: true })

            if (Interaction.channel.name.startsWith('by')) return Interaction.reply({ content: `The Ticket Is Already Used`, ephemeral: true })
            Interaction.reply({ content: `Done Ticket received`, ephemeral: true })
            Interaction.channel.setName(`**By-${Interaction.user.username}`)
        }
            break;
        //
        case 'reminder-code': {
            if (!Interaction.member.permissions.has('MANAGE_ROLES')) return Interaction.reply({
                embeds: [new MessageEmbed().setColor('RED').setDescription(`**Error**
            
You're not from the technical support team.`)
                    .setTimestamp()], ephemeral: true
            })
            const user = db.get(`Ticket__${Interaction.guild.id}`).UserTicket
            const user2 = Interaction.guild.members.cache.get(user)
            if (user2.id === Interaction.user.id) return Interaction.reply({ content: "You can't give yourself", ephemeral: true })
            user2.send({
                content: `**> <:discotoolsxyzicon6:1227387420262142033> Reminder : <@${user}>

> <:discotoolsxyzicon5:1227387421784674486> I've been reminded to head to ticket number <#${Interaction.channel.id}>
**`})

            const remi = new MessageEmbed()
                .setColor("#dfd3d3")
                .setDescription(`The person was reminded in private <@${user}>`)

            Interaction.channel.send({ embeds: [remi] })
            Interaction.reply({ content: `<:discotoolsxyzicon6:1227387420262142033> Done`, ephemeral: true })
        }
            break;
        //
        case 'delete-code': {
            if (!Interaction.member.permissions.has('MANAGE_ROLES')) return Interaction.reply({
                embeds: [new MessageEmbed().setColor('RED').setDescription(`**Error**
            
You're not from the technical support team.`)
                    .setTimestamp()], ephemeral: true
            })
            await Interaction.deferUpdate().catch(() => { })
            const Deletee1 = new MessageEmbed().setColor('#dfd3d3').setDescription(`> Ticket Will Be Deleted In A Few Seconds`)
            Interaction.channel.send({ embeds: [Deletee1] })
            setTimeout(() => {
                Interaction.channel.delete()
            }, 3000)
        }
        break;
        //
        case 'info-code': {
            const ago = Date.now();
          const embedss = new MessageEmbed()
          .setColor(`#dfd3d3`)
          .setFooter(Interaction.user.username, Interaction.user.displayAvatarURL())
          .setThumbnail(Interaction.guild.iconURL())
          .setDescription(`
> Ticket Type
\`\`\` code order \`\`\`
> Ticket owner
<@${db.get(`Ticket__${Interaction.guild.id}`).UserTicket}>

> Ticket admin
<@&1227259103819206698>

> Ticket Name
\`\`\` ${Interaction.channel.name} \`\`\`
> Ticket history
<t:${parseInt(ago / 1000)}:R>`)

Interaction.reply({embeds: [embedss], ephemeral: true})
        }
    }
}

module.exports = button_order;