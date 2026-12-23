const { client, SlashCommandBuilder, ChatInputCommandInteraction, EmbedBuilder, ActionRowBuilder, StringSelectMenuBuilder, ButtonBuilder, ButtonStyle, PermissionFlagsBits } = require('discord.js');
const trLang = require("../lang/tr.json").buildCommands.info;
const enLang = require("../lang/en.json").buildCommands.info;
const createCategoryEmbed = require("../utils/helpCommand/createCategoryEmbed")
const LanguageService = require("../utils/LanguageService");
let langData

module.exports = {
    data: new SlashCommandBuilder()
        .setName(enLang.name)
        .setNameLocalizations({
            tr: trLang.name,
        })
        .setDescription(enLang.description)
        .setDescriptionLocalizations({
            tr: trLang.description,
        })
        .setDMPermission(false)
        .addSubcommand((subcommand) => subcommand
            .setName(enLang.emojimap.name)
            .setNameLocalizations({
                tr: trLang.emojimap.name,
            })
            .setDescription(enLang.emojimap.description)
            .setDescriptionLocalizations({
                tr: trLang.emojimap.description,
            })
        )
        .addSubcommand((subcommand) => subcommand
            .setName(enLang.help.name)
            .setNameLocalizations({
                tr: trLang.help.name,
            })
            .setDescription(enLang.help.description)
            .setDescriptionLocalizations({
                tr: trLang.help.description,
            })
        )
        .addSubcommand((subcommand) => subcommand
            .setName(enLang.serverInfo.name)
            .setNameLocalizations({
                tr: trLang.serverInfo.name,
            })
            .setDescription(enLang.serverInfo.description)
            .setDescriptionLocalizations({
                tr: trLang.serverInfo.description,
            })
        )
        .addSubcommand((subcommand) => subcommand
            .setName(enLang.userInfo.name)
            .setNameLocalizations({
                tr: trLang.userInfo.name,
            })
            .setDescription(enLang.userInfo.description)
            .setDescriptionLocalizations({
                tr: trLang.userInfo.description,
            })
            .addUserOption(option => option
                .setName(enLang.userInfo.options.name)
                .setNameLocalizations({
                    tr: trLang.userInfo.options.name,
                })
                .setDescription(enLang.userInfo.options.description)
                .setDescriptionLocalizations({
                    tr: trLang.userInfo.options.description,
                })
                .setRequired(false)
            )
        )
    ,
    /**
    * 
    * @param {Object} param0 
    * @param {ChatInputCommandInteraction} param0.interaction
    */
    run: async ({ interaction, client }) => {
        langData = await LanguageService.getLocalizedString(interaction.guild.id, 'commands');
        if (!interaction.inGuild()) {
            interaction.reply({
                content: langData.inGuildError,
                ephemeral: true,
            });
            return;
        }
        const mainSubCommand = interaction.options.getSubcommand();
        const queryGuild = {
            guildId: interaction.guild.id,
        };
        langData = langData.info
        switch (mainSubCommand) {
            case "emojimap":
                langData = langData.emojimap;
                const emojis = interaction.guild.emojis.cache.map((e) => `${e} | \`${e}\``);
                const pageSize = 10;
                const pages = Math.ceil(emojis.length / pageSize);
                let currentPage = 0;

                const generateEmbed = (page) => {
                    const start = page * pageSize;
                    const end = start + pageSize;
                    const emojiList = emojis.slice(start, end)
                        .join('\n') || langData.noEmojis;
                    const emojimapEmbed = new EmbedBuilder()
                        .setTitle(langData.title
                            .replace("{{currentPage}}", page + 1)
                            .replace("{{totalPages}}", pageSize)
                        )
                        .setDescription(`${emojiList}`);
                    return emojimapEmbed;
                }
                const emojimapRow = new ActionRowBuilder().addComponents(
                    new ButtonBuilder()
                        .setCustomId('previous')
                        .setLabel(langData.buttonLabels.previous)
                        .setStyle(ButtonStyle.Primary),
                    new ButtonBuilder()
                        .setCustomId('next')
                        .setLabel((langData.buttonLabels.next))
                        .setStyle(ButtonStyle.Primary),
                );

                const emojimapMessage = await interaction.reply({ embeds: [generateEmbed(currentPage)], components: [emojimapRow], fetchReply: true, ephemeral: true });

                const emojimapCollector = await emojimapMessage.createMessageComponentCollector();

                emojimapCollector.on('collect', async interaction => {
                    if (interaction.customId === 'previous') {
                        currentPage--;
                        if (currentPage < 0) {
                            currentPage = pages - 1;
                        }
                    } else if (interaction.customId === 'next') {
                        currentPage++;
                        if (currentPage > pages - 1) {
                            currentPage = 0;
                        }
                    }
                    await interaction.update({ embeds: [generateEmbed(currentPage)], components: [emojimapRow], ephemeral: true });
                });

                emojimapCollector.on('end', async () => {
                    emojimapRow.components.forEach((c) => {
                        c.setDisabled(true);
                    });
                    await emojimapMessage.edit({ components: [emojimapRow], ephemeral: true });
                });
                break;
            case "help":
                langData = langData.help;
                const helpmenu = new ActionRowBuilder().addComponents(
                    new StringSelectMenuBuilder()
                        .setCustomId("helpMenu")
                        .setPlaceholder(langData.helpMenu.placeholder)
                        .addOptions(
                            {
                                label: langData.helpMenu.infoCommands.label,
                                description: langData.helpMenu.infoCommands.description,
                                value: "infoCommands"
                            },
                            {
                                label: langData.helpMenu.chatGuardCommands.label,
                                description: langData.helpMenu.chatGuardCommands.description,
                                value: "chatGuardCommands"
                            },
                            {
                                label: langData.helpMenu.playGamesCommands.label,
                                description: langData.helpMenu.playGamesCommands.description,
                                value: "playGamesCommands"
                            },
                            {
                                label: langData.helpMenu.modrateSystemCommands.label,
                                description: langData.helpMenu.modrateSystemCommands.description,
                                value: "modrateSystemCommands"
                            },
                            {
                                label: langData.helpMenu.levelSystemCommands.label,
                                description: langData.helpMenu.levelSystemCommands.description,
                                value: "levelSystemCommands"
                            },
                            {
                                label: langData.helpMenu.serverSystemCommands.label,
                                description: langData.helpMenu.serverSystemCommands.description,
                                value: "serverSystemCommands"
                            },
                            {
                                label: langData.helpMenu.musicCommands.label,
                                description: langData.helpMenu.musicCommands.description,
                                value: "musicCommands"
                            },
                        ),
                );

                const inviteme = new ActionRowBuilder().addComponents(
                    new ButtonBuilder()
                        .setLabel(langData.helpMenu.inviteMe.label)
                        .setStyle(ButtonStyle.Link)
                        .setURL(langData.helpMenu.inviteMe.url)
                )


                const helpEmbed = new EmbedBuilder()
                    .setTitle("help")
                    .setColor("Blue")
                    .setDescription(langData.helpEmbed)
                    .setTimestamp();
                const helpPageRow = new ActionRowBuilder()
                    .addComponents(
                        new ButtonBuilder()
                            .setCustomId('helpPrevious')
                            .setLabel(langData.buttonLabels.previous)
                            .setStyle(ButtonStyle.Primary),
                        new ButtonBuilder()
                            .setCustomId('helpNext')
                            .setLabel((langData.buttonLabels.next))
                            .setStyle(ButtonStyle.Primary),
                    );
                const helpPageSize = 10;
                let helpPages = 10
                let helpCurrentPage = 0;
                let infoDatCurrentPage = 0;

                const infoData = splitStringIntoArray(langData.InfoCommands);
                const infoDataHelpPages = pageTotalSize(infoData, helpPageSize)
                let infoEmbedGenerate = helpEmbedGenerate(helpPages, infoDataHelpPages, infoDatCurrentPage, infoData)
                const infoDataBtn = helpButtonGenerate("infoData");

                let chatGuardCurrentPage = 0;
                const ChatGuardEmbed = splitStringIntoArray(langData.ChatGuardCommands);
                const ChatGuardPages = pageTotalSize(ChatGuardEmbed, helpPageSize)
                const ChatGuardEmbedGenerate = helpEmbedGenerate(helpPageSize, ChatGuardPages, chatGuardCurrentPage, ChatGuardEmbed)
                const ChatGuardBtn = helpButtonGenerate("ChatGuard");

                let playGamesCurrentPage = 0;
                const PlayGamesEmbed = splitStringIntoArray(langData.PlayGamesCommands);
                const PlayGamesPages = pageTotalSize(PlayGamesEmbed, helpPageSize)
                const PlayGamesEmbedGenerate = helpEmbedGenerate(helpPageSize, PlayGamesPages, playGamesCurrentPage, PlayGamesEmbed)
                const PlayGamesBtn = helpButtonGenerate("PlayGames");

                let modrateSystemCurrentPage = 0;
                const ModrateSystemEmbed = splitStringIntoArray(langData.ModrateSystemCommands);
                const ModrateSystemPages = pageTotalSize(ModrateSystemEmbed, helpPageSize)
                const ModrateSystemEmbedGenerate = helpEmbedGenerate(helpPageSize, ModrateSystemPages, modrateSystemCurrentPage, ModrateSystemEmbed)
                const ModrateSystemBtn = helpButtonGenerate("ModrateSystem");

                let levelSystemCurrentPage = 0;
                const LevelSystemEmbed = splitStringIntoArray(langData.LevelSystemCommands);
                const LevelSystemPages = pageTotalSize(LevelSystemEmbed, helpPageSize)
                const LevelSystemEmbedGenerate = helpEmbedGenerate(helpPageSize, LevelSystemPages, levelSystemCurrentPage, LevelSystemEmbed)
                const LevelSystemBtn = helpButtonGenerate("LevelSystem");

                let serverSystemCurrentPage = 0;
                const ServerSystemEmbed = splitStringIntoArray(langData.ServerSystemCommands);
                const ServerSystemPages = pageTotalSize(ServerSystemEmbed, helpPageSize)
                const ServerSystemEmbedGenerate = helpEmbedGenerate(helpPageSize, ServerSystemPages, serverSystemCurrentPage, ServerSystemEmbed)
                const ServerSystemBtn = helpButtonGenerate("ServerSystem");

                let musicCurrentPage = 0;
                const MusicCommandsEmbed = splitStringIntoArray(langData.MusicCommands);
                const MusicCommandsPages = pageTotalSize(MusicCommandsEmbed, helpPageSize)
                const MusicCommandsEmbedGenerate = helpEmbedGenerate(helpPageSize, MusicCommandsPages, musicCurrentPage, MusicCommandsEmbed)
                const MusicCommandsBtn = helpButtonGenerate("Music");


                const helpMessage = await interaction.reply({ embeds: [helpEmbed], components: [helpmenu, inviteme], ephemeral: true })

                const helpCollector = await helpMessage.createMessageComponentCollector()

                helpCollector.on(`collect`, async (interaction) => {
                    if (interaction.customId === 'helpMenu') {
                        const value = interaction.values[0];
                        if (interaction.user.id !== interaction.user.id) {
                            return await interaction.reply({ content: langData.interactErrMenu.replace("{{user}}", interaction.user.tag), ephemeral: true })
                        }
                        switch (value) {
                            case "infoCommands":
                                await interaction.update({ embeds: [infoEmbedGenerate(infoDatCurrentPage)], components: [infoDataBtn, helpmenu, inviteme] })
                                break;
                            case "chatGuardCommands":
                                await interaction.update({ embeds: [ChatGuardEmbedGenerate(chatGuardCurrentPage)], components: [ChatGuardBtn, helpmenu, inviteme] })
                                break;
                            case "playGamesCommands":
                                await interaction.update({ embeds: [PlayGamesEmbedGenerate(playGamesCurrentPage)], components: [PlayGamesBtn, helpmenu, inviteme] })
                                break;
                            case "modrateSystemCommands":
                                await interaction.update({ embeds: [ModrateSystemEmbedGenerate(modrateSystemCurrentPage)], components: [ModrateSystemBtn, helpmenu, inviteme] })
                                break;
                            case "levelSystemCommands":
                                await interaction.update({ embeds: [LevelSystemEmbedGenerate(levelSystemCurrentPage)], components: [LevelSystemBtn, helpmenu, inviteme] })
                                break;
                            case "serverSystemCommands":
                                await interaction.update({ embeds: [ServerSystemEmbedGenerate(serverSystemCurrentPage)], components: [ServerSystemBtn, helpmenu, inviteme] })
                                break;
                            case "musicCommands":
                                await interaction.update({ embeds: [MusicCommandsEmbedGenerate(musicCurrentPage)], components: [MusicCommandsBtn, helpmenu, inviteme] })
                                break;
                        }
                    }
                    switch (interaction.customId) {
                        case "infoDataNext":
                            infoDatCurrentPage++;
                            if (infoDatCurrentPage > infoDataHelpPages - 1) {
                                infoDatCurrentPage = 0;
                            }

                            await interaction.update({ embeds: [infoEmbedGenerate(infoDatCurrentPage)], components: [infoDataBtn, helpmenu, inviteme] });

                            break;
                        case "infoDataPrevious":
                            infoDatCurrentPage--;
                            if (infoDatCurrentPage < 0) {
                                infoDatCurrentPage = infoDataHelpPages - 1;
                            }
                            await interaction.update({ embeds: [infoEmbedGenerate(infoDatCurrentPage)], components: [infoDataBtn, helpmenu, inviteme] });
                            break;
                        case "ChatGuarddNext":
                            chatGuardCurrentPage++;
                            if (chatGuardCurrentPage > ChatGuardPages - 1) {
                                chatGuardCurrentPage = 0;
                            } try {
                                await interaction.update({ embeds: [ChatGuardEmbedGenerate(chatGuardCurrentPage)], components: [ChatGuardBtn, helpmenu, inviteme] });
                            } catch (error) {
                                console.error(error);
                            }
                            break;
                        case "ChatGuardPrevious":
                            chatGuardCurrentPage--;
                            if (chatGuardCurrentPage < 0) {
                                chatGuardCurrentPage = ChatGuardPages - 1;
                            }
                            await interaction.update({ embeds: [ChatGuardEmbedGenerate(chatGuardCurrentPage)], components: [ChatGuardBtn, helpmenu, inviteme] });
                            break;
                        case "PlayGamesNext":
                            playGamesCurrentPage++;
                            if (playGamesCurrentPage > PlayGamesPages - 1) {
                                playGamesCurrentPage = 0;
                            }
                            await interaction.update({ embeds: [PlayGamesEmbedGenerate(playGamesCurrentPage)], components: [PlayGamesBtn, helpmenu, inviteme] });
                            break;
                        case "PlayGamesPrevious":
                            playGamesCurrentPage--;
                            if (playGamesCurrentPage < 0) {
                                playGamesCurrentPage = PlayGamesPages - 1;
                            }
                            await interaction.update({ embeds: [PlayGamesEmbedGenerate(playGamesCurrentPage)], components: [PlayGamesBtn, helpmenu, inviteme] });
                            break;
                        case "ModrateSystemNext":
                            modrateSystemCurrentPage++;
                            if (modrateSystemCurrentPage > ModrateSystemPages - 1) {
                                modrateSystemCurrentPage = 0;
                            }
                            await interaction.update({ embeds: [ModrateSystemEmbedGenerate(modrateSystemCurrentPage)], components: [ModrateSystemBtn, helpmenu, inviteme] });
                            break;
                        case "ModrateSystemPrevious":
                            modrateSystemCurrentPage--;
                            if (modrateSystemCurrentPage < 0) {
                                modrateSystemCurrentPage = ModrateSystemPages - 1;
                            }
                            await interaction.update({ embeds: [ModrateSystemEmbedGenerate(modrateSystemCurrentPage)], components: [ModrateSystemBtn, helpmenu, inviteme] });
                            break;
                        case "LevelSystemNext":
                            levelSystemCurrentPage++;
                            if (levelSystemCurrentPage > LevelSystemPages - 1) {
                                levelSystemCurrentPage = 0;
                            }
                            await interaction.update({ embeds: [LevelSystemEmbedGenerate(levelSystemCurrentPage)], components: [LevelSystemBtn, helpmenu, inviteme] });
                            break;
                        case "LevelSystemPrevious":
                            levelSystemCurrentPage--;
                            if (levelSystemCurrentPage < 0) {
                                levelSystemCurrentPage = LevelSystemPages - 1;
                            }
                            await interaction.update({ embeds: [LevelSystemEmbedGenerate(levelSystemCurrentPage)], components: [LevelSystemBtn, helpmenu, inviteme] });
                            break;
                        case "ServerSystemNext":
                            serverSystemCurrentPage++;
                            if (serverSystemCurrentPage > ServerSystemPages - 1) {
                                serverSystemCurrentPage = 0;
                            }
                            await interaction.update({ embeds: [ServerSystemEmbedGenerate(serverSystemCurrentPage)], components: [ServerSystemBtn, helpmenu, inviteme] });
                            break;
                        case "ServerSystemPrevious":
                            serverSystemCurrentPage--;
                            if (serverSystemCurrentPage < 0) {
                                serverSystemCurrentPage = ServerSystemPages - 1;
                            }
                            await interaction.update({ embeds: [ServerSystemEmbedGenerate(serverSystemCurrentPage)], components: [ServerSystemBtn, helpmenu, inviteme] });
                            break;
                        case "MusicNext":
                            musicCurrentPage++;
                            if (musicCurrentPage > MusicCommandsPages - 1) {
                                musicCurrentPage = 0;
                            }
                            await interaction.update({ embeds: [MusicCommandsEmbedGenerate(musicCurrentPage)], components: [MusicCommandsBtn, helpmenu, inviteme] });
                            break;
                        case "MusicPrevious":
                            musicCurrentPage--;
                            if (musicCurrentPage < 0) {
                                musicCurrentPage = MusicCommandsPages - 1;
                            }
                            await interaction.update({ embeds: [MusicCommandsEmbedGenerate(musicCurrentPage)], components: [MusicCommandsBtn, helpmenu, inviteme] });
                            break;
                    }
                })
                break;
            case "server-info":
                langData = langData.serverInfo;
                if (!interaction.memberPermissions.has('ManageChannels')) {
                    await interaction.reply({
                        content: langData.permissionError,
                        ephemeral: true,
                    });
                    return;
                }
                const { guild } = interaction;
                const serverInfoEmbed = new EmbedBuilder({
                    author: { name: guild.name, iconURL: guild.iconURL({ size: 256 }) },
                    fields: [
                        { name: langData.owner, value: (await guild.fetchOwner()).user.tag, inline: true },
                        { name: langData.textChannels, value: guild.channels.cache.filter((c) => c.type === 0).toJSON().length, inline: true },
                        { name: langData.voiceChannels, value: guild.channels.cache.filter((c) => c.type === 2).toJSON().length, inline: true },
                        { name: langData.categories, value: guild.channels.cache.filter((c) => c.type === 4).toJSON().length, inline: true },
                        { name: langData.members, value: guild.memberCount, inline: true },
                        { name: langData.roles, value: guild.roles.cache.size, inline: true },
                        { name: langData.roleList, value: guild.roles.cache.toJSON().join(', ') }
                    ],
                    footer: {
                        text: langData.footer.replace("{{guildId}}", guild.id).replace("{{createdAt}}", guild.createdAt.toDateString())
                    }
                })
                interaction.reply({ embeds: [serverInfoEmbed], ephemeral: true })
                break;
            case "user-info":
                langData = langData.userInfo
                const user = interaction.options.getUser('user') || interaction.user;
                const member = await interaction.guild.members.fetch(user.id);
                const userAvatar = user.displayAvatarURL({ size: 32 });
                const nick = member.displayName || langData.none;
                const botStatus = user.bot ? langData.yes : langData.no;
                const userInfoEmbed = new EmbedBuilder()
                    .setColor('Green')
                    .setTitle(langData.title.replace("{{username}}", user.username))
                    .setThumbnail(userAvatar)
                    .addFields(
                        {
                            name: langData.joinedDiscord,
                            value: `<t:${Math.floor(user.createdAt.getTime() / 1000)}:R>`,
                            inline: true,
                        },
                        {
                            name: langData.joinedServer,
                            value: `<t:${Math.floor(member.joinedAt.getTime() / 1000)}:R>`,
                            inline: true,
                        },
                        {
                            name: langData.nickname,
                            value: nick,
                            inline: false,
                        },
                        {
                            name: langData.boostedServer,
                            value: member.premiumSince ? langData.yes : langData.no,
                            inline: false,
                        },
                        {
                            name: langData.bot,
                            value: botStatus,
                            inline: false,
                        }
                    )
                    .setTimestamp()
                    .setFooter({ text: langData.footer.replace("{{userId}}", user.id) })
                await interaction.reply({ embeds: [userInfoEmbed], ephemeral: true });
                break;
            case "ping":
                await interaction.deferReply({ ephemeral: true });

                const reply = await interaction.fetchReply();

                const ping = reply.createdTimestamp - interaction.createdTimestamp;

                interaction.editReply(langData.ping.replace("{{ping}}", ping).replace("{{websocketPing}}", client.ws.ping));
                break;
        }

    }
}


function splitStringIntoArray(inputString) {
    return inputString.split('\n').map(line => line.trim()).filter(Boolean);
}

function helpEmbedGenerate(helpPageSize, totalPageSize, page, data) {
    return (page) => {
        const start = page * helpPageSize;
        const end = start + helpPageSize;
        const helpList = data.slice(start, end).join('\n');

        const infoEmbed = new EmbedBuilder()
            .setTitle(langData.title
                .replace("{{currentPage}}", page + 1)
                .replace("{{totalPages}}", totalPageSize)
            )
            .setDescription(`${helpList}`);

        return infoEmbed;
    };
}
function helpButtonGenerate(name) {
    return new ActionRowBuilder()
        .addComponents(
            new ButtonBuilder()
                .setCustomId(name + 'Previous')
                .setLabel(langData.buttonLabels.previous)
                .setStyle(ButtonStyle.Primary),
            new ButtonBuilder()
                .setCustomId(name + 'Next')
                .setLabel((langData.buttonLabels.next))
                .setStyle(ButtonStyle.Primary),
        );
}
function pageTotalSize(data, helpPageSize) {
    return Math.ceil(data.length / helpPageSize);
}