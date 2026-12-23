const { EmbedBuilder } = require("discord.js");

module.exports = (color, command) => {
    const helpEmbed = new EmbedBuilder()
        .setTitle('Commands')
        .setColor(color)
        .setDescription(command)
        .setTimestamp();
    return helpEmbed;
};
