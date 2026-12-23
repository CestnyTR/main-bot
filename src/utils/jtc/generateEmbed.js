const { EmbedBuilder } = require("discord.js");

module.exports = (channelConfig, langData) => {
    const { isLocked, isInvisible, participantNum, ownerId } = channelConfig;
    const jtcEmbed = new EmbedBuilder()
        .setAuthor({ name: langData.title })
        .setDescription(langData.description)
        .addFields(
            {
                name: langData.locked,
                value: `${isLocked ? langData.yes : langData.no}`,
                inline: true
            },
            {
                name: langData.visible,
                value: `${isInvisible ? langData.yes : langData.no}`,
                inline: true
            },
            {
                name: langData.participantCont,
                value: `${participantNum}`,
                inline: false
            },
            {
                name: langData.owner,
                value: `<@${ownerId}>`,
                inline: true
            },
        )
        .setFooter({ text: langData.footer })
        .setTimestamp();
    return jtcEmbed;
}