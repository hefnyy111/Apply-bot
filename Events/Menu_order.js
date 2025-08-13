const { Client, Intents, Collection, MessageEmbed, MessageActionRow, MessageButton, MessageSelectMenu, MessageAttachment } = require('discord.js')

 /**
  * @param { import('discord.js').Client } Client 
  * @param { import('discord.js').ButtonInteraction } Interaction 
  */

 const Menu_order = async (Client, Interaction, args) => {
     switch (Interaction.values[0]) {
     case 'bot': {
        const embed_bot = new MessageEmbed()
          .setColor('#dfd3d3')
          .setTitle('Buy bots')
          .setDescription(`<:discotoolsxyzicon1:1266105177169989713> Hello ${Interaction.user}
          
<:discotoolsxyzicon3:1227356126748872857> Please choose the type of bot you want to buy through the options below.`)

.setTimestamp()
.setThumbnail(Interaction.guild.iconURL())
      const options1 = new MessageActionRow()
      .setComponents(new MessageSelectMenu() 
      .setCustomId('asd1')
      .setOptions([
        {
            label: 'Bot system',
            description: 'Click here to buy.',
            emoji: '<:discotoolsxyzicon3:1227356126748872857>',
            value: 'Bot_system'
        },{
            label: 'Bot tax',
            description: 'Click here to buy.',
            emoji: '<:discotoolsxyzicon3:1227356126748872857>',
            value: 'Bot_tax'
        },{
            label: 'Bot fonts',
            description: 'Click here to buy.',
            emoji: '<:discotoolsxyzicon3:1227356126748872857>',
            value: 'Bot_fonts'
        },{
            label: 'Bot collect roles',
            description: 'Click here to buy.',
            emoji: '<:discotoolsxyzicon3:1227356126748872857>',
            value: 'Bot_collect_roles'
        },{
            label: 'Bot ticket',
            description: 'Click here to buy.',
            emoji: '<:discotoolsxyzicon3:1227356126748872857>',
            value: 'Bot_ticket'
        },{
            label: 'Bot autoline',
            description: 'Click here to buy.',
            emoji: '<:discotoolsxyzicon3:1227356126748872857>',
            value: 'Bot_autoline'
        },{
            label: 'Bot azkar',
            description: 'Click here to buy.',
            emoji: '<:discotoolsxyzicon3:1227356126748872857>',
            value: 'Bot_azkar'
        },{
            label: 'Bot shop',
            description: 'Click here to buy.',
            emoji: '<:discotoolsxyzicon3:1227356126748872857>',
            value: 'Bot_shop'
        },{
            label: 'Bot suggestions',
            description: 'Click here to buy.',
            emoji: '<:discotoolsxyzicon3:1227356126748872857>',
            value: 'Bot_suggestion'
        },{
            label: 'Bot broadcast',
            description: 'Click here to buy.',
            emoji: '<:discotoolsxyzicon3:1227356126748872857>',
            value: 'Bot_broadcast'
        },{
            label: 'Bot protection',
            description: 'Click here to buy.',
            emoji: '<:discotoolsxyzicon3:1227356126748872857>',
            value: 'Bot_protections'
        },{
            label: 'Bot games',
            description: 'Click here to buy.',
            emoji: '<:discotoolsxyzicon3:1227356126748872857>',
            value: 'Bot_games'
        },{
            label: 'Bot logger',
            description: 'Click here to buy.',
            emoji: '<:discotoolsxyzicon3:1227356126748872857>',
            value: 'Bot_logger'
        },{
            label: 'Bot feedback',
            description: 'Click here to buy.',
            emoji: '<:discotoolsxyzicon3:1227356126748872857>',
            value: 'Bot_feedback'
        },{
            label: 'Bot voice-temporary',
            description: 'Click here to buy.',
            emoji: '<:discotoolsxyzicon3:1227356126748872857>',
            value: 'Bot_voice_temporary'
        }]))
        const options2 = new MessageActionRow()
        .setComponents(new MessageSelectMenu() 
        .setCustomId('sad2')
       .setOptions([
        {
            label: 'Bot voice-temporary&control',
            description: 'Click here to buy.',
            emoji: '<:discotoolsxyzicon3:1227356126748872857>',
            value: 'Bot_voice_temporary&control'
        },{
            label: 'Bot scrims pubg',
            description: 'Click here to buy.',
            emoji: '<:discotoolsxyzicon3:1227356126748872857>',
            value: 'Bot_scrims_pubg'
        },{
            label: 'Bot tdm pubg',
            description: 'Click here to buy.',
            emoji: '<:discotoolsxyzicon3:1227356126748872857>',
            value: 'Bot_tdm_pubg'
        },{
            label: 'Bot scrim&tdm',
            description: 'Click here to buy.',
            emoji: '<:discotoolsxyzicon3:1227356126748872857>',
            value: 'Bot_scrim&tdm'
        },{
            label: 'Bot funs',
            description: 'Click here to buy.',
            emoji: '<:discotoolsxyzicon3:1227356126748872857>',
            value: 'Bot_funs'
        },{
            label: 'Bot apply clan pubg',
            description: 'Click here to  buy.',
            emoji: '<:discotoolsxyzicon3:1227356126748872857>',
            value: 'Bot_apply_clan_pubg'
        },{
            label: 'Bot apply staff',
            description: 'Click here to  buy.',
            emoji: '<:discotoolsxyzicon3:1227356126748872857>',
            value: 'Bot_apply_staff'
        },{
            label: 'Bot welcome',
            description: 'Click here to  buy.',
            emoji: '<:discotoolsxyzicon3:1227356126748872857>',
            value: 'Bot_welcome'
        },{
            label: 'Bot order-shop',
            description: 'Click here to  buy.',
            emoji: '<:discotoolsxyzicon3:1227356126748872857>',
            value: 'Bot_order-shop'
        },{
            label: 'Bot secrity',
            description: 'Click here to  buy.',
            emoji: '<:discotoolsxyzicon3:1227356126748872857>',
            value: 'Bot_secrity'
       
        
        },{
            label: 'Bot giveaway',
            description: 'Click here to  buy.',
            emoji: '<:discotoolsxyzicon3:1227356126748872857>',
            value: 'Bot_giveaway'
        },{
            label: 'Bot calculator',
            description: 'Click here to  buy.',
            emoji: '<:discotoolsxyzicon3:1227356126748872857>',
            value: 'Bot_calculator'
        },{
            label: 'Bot automode',
            description: 'Click here to  buy.',
            emoji: '<:discotoolsxyzicon3:1227356126748872857>',
            value: 'Bot_automode'
        },{
            label: 'Bot blacklist',
            description: 'Click here to  buy.',
            emoji: '<:discotoolsxyzicon3:1227356126748872857>',
            value: 'Bot_blacklist'
        },{
            label: 'Bot apply',
            description: 'Click here to  buy.',
            emoji: '<:discotoolsxyzicon3:1227356126748872857>',
            value: 'Bot_apply'
        },{
            label: 'Bot system store',
            description: 'Click here to  buy.',
            emoji: '<:discotoolsxyzicon3:1227356126748872857>',
            value: 'Bot_system store'
        }
      ]))

      Interaction.reply({embeds: [embed_bot], components: [options1, options2]})
     }

}
}

module.exports = Menu_order;