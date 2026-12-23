const { Interaction, ModalBuilder, TextInputBuilder, TextInputStyle, ActionRowBuilder } = require("discord.js");
const joinDb = require('../../models/JoinToCreate');
const joinChannelDb = require('../../models/JoinToCreateChannels');
const generateEmbed = require("../../utils/jtc/generateEmbed");
const generateRow = require("../../utils/jtc/generateRow");
const LanguageService = require("../../utils/LanguageService"); // Dil servisi eklenmiş
let langData
/**
 * @param {Interaction} interaction
 */
module.exports = async (interaction, client) => {
    if (!interaction.isModalSubmit() || !interaction.customId) return;
    const command = interaction.customId;
    if (command !== "particitantMdlId" && command !== "chanceOwnerMdlId") {
        return;
    }
    const ownerChanceData = await joinChannelDb.findOne({ guildId: interaction.guild.id, UserId: interaction.user.id });
    const config = await joinChannelDb.findOne({ guildId: interaction.guild.id });
    const channelConfig = config?.Channels.find(
        (channel) => channel.channelId === interaction.channelId
    );
    await interaction.deferReply({ ephemeral: true });
    langData = await LanguageService.getLocalizedString(interaction.guildId, "events");
    langData = langData.jtcBtns

    if (!channelConfig || channelConfig.ownerId !== interaction.user.id) {
        return interaction.editReply({
            content: langData.cantUse,
            ephemeral: true
        })
    }
    const { fields, guild, member } = interaction;
    const { channelId, msgId, ownerId, participantNum } = channelConfig;
    const channel = client.channels.cache.get(channelId);
    const originalMessage = await channel.messages.fetch(msgId);
    switch (command) {
        case "particitantMdlId":
            let newParticipantCount = parseInt(fields.getTextInputValue("particitantTextId"))
            if (isNaN(newParticipantCount) || newParticipantCount < 2 || newParticipantCount >= 100) {
                interaction.editReply({ content: langData.errParticitant, ephemeral: true });
                return;
            }
            await interaction.channel.edit({ userLimit: newParticipantCount });
            channelConfig.participantNum = newParticipantCount;
            await config.save().catch((err) => console.log(err));
            await originalMessage.edit({
                embeds: [generateEmbed(channelConfig, langData.msg)],
                components: [generateRow(channelConfig, langData.btn)]
            })
            interaction.editReply({ content: langData.newParticitant.replace("{{num}}", newParticipantCount), ephemeral: true });

            break;
        case "chanceOwnerMdlId":
            let target = fields.getTextInputValue("chanceOwnerTextId");
            const targetMember = await guild.members.cache.get(target)
            if (!targetMember) {
                return interaction.followUp({
                    content: langData.invalidMember,
                    ephemeral: true
                })
            }
            const userVoiceChannel = member.voice?.channel;
            const targetVoiceChannel = targetMember.voice?.channel;
            if (!userVoiceChannel || !targetVoiceChannel || !targetMember.voice) {
                return interaction.followUp({
                    content: langData.sameCH.replace("{{targetMember}}", targetMember),
                    ephemeral: true
                })
            }
            channelConfig.ownerId = targetMember.id;
            ownerChanceData.UserId = targetMember.id;
            const channel = guild.channels.cache.get(channelConfig.channelId);
            await channel.edit({ name: `${targetMember.user.username}-channel` })
            await ownerChanceData.save().catch((err) => console.error(err))
            await config.save().catch((err) => console.error(err))
            interaction.followUp({ content: langData.succesOwnerChance.replace("{{targetMember}}", targetMember), ephemeral: true })
            break;
    }




};

