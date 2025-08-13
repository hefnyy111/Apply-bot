const { Client, Intents, Collection, MessageEmbed, MessageActionRow, MessageButton, MessageSelectMenu, MessageAttachment, Interaction } = require('discord.js')

const { Modal, showModal, TextInputComponent } = require('discord-modals')
const { Database } = require('st.db')
const sttt = new Database('Data/apply_staff')
const staff_apply = async (Client, Interaction) => {
    switch (Interaction.customId) {
        case 'apply-staff': {

            const butt = new MessageActionRow()
                .addComponents(new MessageButton().setLabel('Compelete').setStyle('SECONDARY').setCustomId('Compelete_apply'))

            Interaction.reply({
                content: `**__ملحوظات__**
\`1-\` يرجي عند فتح تذكرة انتظار الرد من الادارة

\`2-\` يرجي عدم المنشن لتجنت غلق التذكرة

\`3-\` يرجي احترام الادارة وتجنب الألفاظ

\`4-\` اذا تم استدعائك من الادارة وعدم الرد خلال ساعة سيتم اغلاق التذكرة`, components: [butt], ephemeral: true
            })
        }
            break;
        /////////////////////
        case 'Compelete_apply': {
            const moddal = new Modal()
                .setCustomId('modal_compelete')
                .setTitle(`Appy to staff`)
                .addComponents(new TextInputComponent().setLabel('Name').setStyle('SHORT').setMinLength(2).setPlaceholder(`الإِسم`).setCustomId('name'),
                    new TextInputComponent().setLabel('Age').setStyle('SHORT').setMinLength(2).setPlaceholder(`العمر`).setCustomId('age'),
                    new TextInputComponent().setLabel('Duration of reaction').setStyle('SHORT').setMinLength(1).setPlaceholder(`مدة التفاعل`).setCustomId('duration'),
                    new TextInputComponent().setLabel('What is your experience?').setStyle('SHORT').setMinLength(3).setPlaceholder(`ما هي خبرتك؟`).setCustomId('experienc'),
                    new TextInputComponent().setLabel('The role on which it is presented?').setStyle('SHORT').setMinLength(3).setPlaceholder(`الرول التي تقدم عليها؟`).setCustomId('role'))

            showModal(moddal, { client: Client, interaction: Interaction })

            Client.on('interactionCreate', async Interaction => {
                if (Interaction.customId === 'modal_compelete') {
                    if (sttt.get(`Ticket__staff_apply_${Interaction.user.id}`)) return Interaction.reply({ content: `<a:736257973906571306:1227377781143240715> __Warning__ : **Ticket limit reached, You already have 1 tickets open of the 1 allowed for this panel**`, ephemeral: true })

                    const name1 = Interaction.fields.getTextInputValue('name')
                    const age1 = Interaction.fields.getTextInputValue('age')
                    const duration1 = Interaction.fields.getTextInputValue('duration')
                    const expreience1 = Interaction.fields.getTextInputValue('experienc')
                    const role1 = Interaction.fields.getTextInputValue('role')

                    sttt.add(`Ticket_staff_${Interaction.guild.id}`, 1)
                    const ticket = sttt.get(`Ticket_staff_${Interaction.guild.id}`)
                    const idd = ticket.toString().padStart(2);
                    Interaction.guild.channels.create(`apply-${idd}`, {
                        type: 'GUILD_TEXT',
                        permissionOverwrites: [
                            {
                                id: Interaction.guild.roles.everyone.id,
                                deny: ['VIEW_CHANNEL']
                            }, {
                                id: Interaction.user.id,
                                allow: ['VIEW_CHANNEL', 'SEND_MESSAGES']
                            }, {
                                id: `1227259103819206698`,
                                allow: ['SEND_MESSAGES', 'VIEW_CHANNEL']
                            }
                        ],
                        //open
                        parent: '1229467615416553573'
                    }).then((Channel) => {
                        sttt.set(`Ticket__staff_conut_${Interaction.user.id}`, Channel.id);
                 Interaction.update({content: `Ticket Created: ${Channel}`, components: [], ephemeral: true})
                        
// data
                        setTimeout(() => {
                            sttt.set(`Ticket_staff_apply_${Interaction.guild.id}`, {
                                TicketCount: idd,
                                UserTicket: Interaction.user.id,
                                guild: Interaction.guild.name,
                                CreatedBy: Interaction.user.id
                            })
                        }, 2000)

                        

                    })
                }
            })
        }
    }
}

module.exports = staff_apply;