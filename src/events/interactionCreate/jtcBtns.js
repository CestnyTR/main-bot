const { ModalBuilder, bit, TextInputBuilder, TextInputStyle, ActionRowBuilder, EmbedBuilder, ButtonBuilder, ButtonStyle } = require("discord.js");
const joinDb = require('../../models/JoinToCreate');
const joinChannelDb = require('../../models/JoinToCreateChannels');
const LanguageService = require("../../utils/LanguageService"); // Dil servisi eklenmiş
let langData
const generateEmbed = require("../../utils/jtc/generateEmbed");
const generateRow = require("../../utils/jtc/generateRow");

/**
 * @param {Interaction} interaction
 */
module.exports = async (interaction, client) => {
    if (!interaction.isButton() || !interaction.customId) return;

    const command = interaction.customId;


    if (command !== "lockBtnId" && command !== "visibleBtnId" && command !== "participantBtnId" && command !== "changeOwnershipBtnId") {
        return;
    }

    const config = await joinChannelDb.findOne({ guildId: interaction.guild.id });
    const channelConfig = config?.Channels.find(
        (channel) => channel.channelId === interaction.channelId
    );
    langData = await LanguageService.getLocalizedString(interaction.guildId, "events");
    langData = langData.jtcBtns
    if (!channelConfig || channelConfig.ownerId !== interaction.user.id) {
        return interaction.reply({
            content: langData.cantUse,
            ephemeral: true
        })
    }
    const { channelId, msgId, isLocked, isInvisible, } = channelConfig;
    const channel = client.channels.cache.get(channelId);
    const originalMessage = await channel.messages.fetch(msgId);

    switch (command) {
        case "lockBtnId":
            if (!isLocked) {
                await interaction.channel.permissionOverwrites.edit(
                    interaction.guild.roles.everyone,
                    {
                        Connect: false,
                    }
                )
                await interaction.channel.permissionOverwrites.edit(
                    interaction.user,
                    {
                        Connect: true,
                    }
                )
                channelConfig.isLocked = true
                await config.save().catch((err) => console.log(err));
                await originalMessage.edit({
                    embeds: [generateEmbed(channelConfig, langData.msg)],
                    components: [generateRow(channelConfig, langData.btn)]

                })
                interaction.reply({ content: langData.lockedClose, ephemeral: true });

            }
            else {
                await interaction.channel.permissionOverwrites.edit(
                    interaction.guild.roles.everyone,
                    {
                        Connect: true,
                    }
                )
                await interaction.channel.permissionOverwrites.edit(
                    interaction.user,
                    {
                        Connect: true,
                    }
                )
                channelConfig.isLocked = false
                await config.save().catch((err) => console.log(err));
                await originalMessage.edit({
                    embeds: [generateEmbed(channelConfig, langData.msg)],
                    components: [generateRow(channelConfig, langData.btn)]

                })
                interaction.reply({ content: langData.lockedOpen, ephemeral: true });
            }
            break;
        case "visibleBtnId":
            if (!isInvisible) {
                await interaction.channel.permissionOverwrites.edit(
                    interaction.guild.roles.everyone,
                    {
                        ViewChannel: false,
                    }
                )
                await interaction.channel.permissionOverwrites.edit(
                    interaction.user,
                    {
                        ViewChannel: true,
                    }
                )
                channelConfig.isInvisible = true
                await config.save().catch((err) => console.log(err));
                await originalMessage.edit({
                    embeds: [generateEmbed(channelConfig, langData.msg)],
                    components: [generateRow(channelConfig, langData.btn)]

                })
                interaction.reply({ content: langData.visible, ephemeral: true });
            } else {
                await interaction.channel.permissionOverwrites.edit(
                    interaction.guild.roles.everyone,
                    {
                        ViewChannel: true,
                    }
                )
                await interaction.channel.permissionOverwrites.edit(
                    interaction.user,
                    {
                        ViewChannel: true,
                    }
                )
                channelConfig.isInvisible = false
                await config.save().catch((err) => console.log(err));
                await originalMessage.edit({
                    embeds: [generateEmbed(channelConfig, langData.msg)],
                    components: [generateRow(channelConfig, langData.btn)]

                })
                interaction.reply({ content: langData.visible, ephemeral: true });
            }
            break;
        case "participantBtnId":
            const participantModal = new ModalBuilder()
                .setCustomId("particitantMdlId")
                .setTitle(langData.newParticitantTitle)
            const participantTextInput = createTextInput("particitantTextId", langData.particitantText, langData.particitantTextLabel, 1, 2)
            const participantRow = new ActionRowBuilder().addComponents(participantTextInput)
            participantModal.addComponents(participantRow);
            await interaction.showModal(participantModal);
            break;
        case "changeOwnershipBtnId":
            const ownershipModal = new ModalBuilder()
                .setCustomId("chanceOwnerMdlId")
                .setTitle(langData.chanceOwnerTitle)
            const ownershipTextInput = createTextInput("chanceOwnerTextId", langData.chanceOwnerText, langData.chanceOwnerPlaceHolder, 1, 25)
            const ownershipRow = new ActionRowBuilder().addComponents(ownershipTextInput)
            ownershipModal.addComponents(ownershipRow);
            await interaction.showModal(ownershipModal);
            break;
        default:
            return;
    }

}

function dbConnect() {

}
function createTextInput(customId, label, placeholder, minLength, maxLength) {
    return new TextInputBuilder()
        .setCustomId(customId)
        .setLabel(label)
        .setPlaceholder(placeholder)
        .setStyle(TextInputStyle.Short)
        .setRequired(true)
        .setMinLength(minLength)
        .setMaxLength(maxLength)
        .setRequired();
}