const { EmbedBuilder, ActionRowBuilder, ButtonStyle, ButtonBuilder } = require("discord.js");

module.exports = (channelConfig, langData) => {
    const { isLocked, isInvisible, } = channelConfig;
    const lockBtn = new ButtonBuilder()
        .setCustomId("lockBtnId")
        .setEmoji(isLocked ? "🔒" : "🔓")
        .setLabel(`${isLocked ? langData.unLock : langData.lock}`)
        .setStyle(ButtonStyle.Primary)
    const visibleBtn = new ButtonBuilder()
        .setCustomId("visibleBtnId")
        .setEmoji(isInvisible ? "👀" : "🔎")
        .setLabel(`${isInvisible ? langData.visible : langData.invisible}`)
        .setStyle(ButtonStyle.Primary);
    const participantBtn = new ButtonBuilder()
        .setCustomId("participantBtnId")
        .setEmoji("👥")
        .setLabel(langData.participant)
        .setStyle(ButtonStyle.Primary);
    const changeOwnershipBtnId = new ButtonBuilder()
        .setCustomId("changeOwnershipBtnId")
        .setEmoji("🔁")
        .setLabel(langData.change)
        .setStyle(ButtonStyle.Primary)
    const row = new ActionRowBuilder().addComponents(lockBtn, visibleBtn, participantBtn, changeOwnershipBtnId)
    return row;
}