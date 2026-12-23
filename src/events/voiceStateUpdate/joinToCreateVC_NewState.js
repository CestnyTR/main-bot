const { EmbedBuilder, ChannelType, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js')
const joinDb = require('../../models/JoinToCreate');
const joinChannelDb = require('../../models/JoinToCreateChannels');
const LanguageService = require("../../utils/LanguageService");
const generateEmbed = require("../../utils/jtc/generateEmbed");
const generateRow = require("../../utils/jtc/generateRow");

let langData
module.exports = async (oldState, newState) => {

    if (newState.member.guild === null) return;

    const joinData = await joinDb.findOne({ guildId: newState.member.guild.id })
    let joinChannelData = await joinChannelDb.findOne({ guildId: newState.member.guild.id, UserId: newState.member.id })
    const voiceChannel = newState.channel;

    if (!joinData) return;
    if (!voiceChannel) return;
    if (voiceChannel.id === joinData.Channel) {
        langData = await LanguageService.getLocalizedString(newState.member.guild.id, 'events');
        langData = langData.jtcNewState
        if (joinChannelData) {
            try {
                await newState.member.send({ content: langData.have.replace("{{joinChannelData.Channel}}", joinChannelData.Channel), ephemeral: true });
            } catch (error) {
                return;
            }
            return;
        } else {
            //!create Channel

            const channel = await newState.member.guild.channels.create({
                type: ChannelType.GuildVoice,
                name: langData.chName.replace("{{newState.member.user.username}}", newState.member.user.username),
                userLimit: joinData.VoiceLimit,
                parent: joinData.Category,
            })
            await newState.member.voice.setChannel(channel.id);
            const Channels = {
                msgId: "",
                ownerId: newState.member.id,
                isLocked: false,
                isInvisible: false,
                participantNum: joinData.VoiceLimit,
                channelId: channel.id,
            }

            const msg = await channel.send({
                embeds: [generateEmbed(Channels, langData.msg)], components: [generateRow(Channels, langData.btn)]
            })
            Channels.msgId = msg.id;
            //!db work
            setTimeout(() => {
                joinChannelDb.create({
                    guildId: newState.member.guild.id,
                    Channel: channel.id,
                    UserId: newState.member.id,
                    Channels: Channels
                });
            }, 500);
            const msgLink = `https://discord.com/channels/${newState.member.guild.id}/${channel.id}/${msg.id}`
            //!embed work
            const dmEmbed = new EmbedBuilder()
                .setColor('Green')
                .setTimestamp()
                .setAuthor({ name: langData.author })
                .setFooter({ text: langData.footer })
                .setTitle(langData.title)//<#${joinChannelData.Channel}>
                .addFields({
                    name: langData.name, value: langData.value
                        .replace("{{newState.member.guild.name}}", newState.member.guild.name)
                        .replace("{{channel.id}}", channel.id)
                },
                    { name: langData.edit, value: langData.clickHere + `(${msgLink})` })
            try {
                await newState.member.send({ embeds: [dmEmbed], })
            } catch (error) {
                return;
            }
            return;
        }
    }
}
