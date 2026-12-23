const { Schema, model } = require('mongoose')
const joinToCreateChannelsSchema = new Schema({
    guildId: {
        type: String,
        required: true,
    },
    UserId: {
        type: String,
        required: true,
    },
    Channel: {
        type: String,
        required: true,
    },
    Channels: [
        {
            channelId: { type: String, required: true, },
            msgId: { type: String, required: true, },
            isLocked: { type: Boolean, default: false, },
            ownerId: { type: String, required: true, },
            isInvisible: { type: Boolean, default: false, },
            participantNum: { type: Number, default: false, },
        },
    ],

},
    { strict: false }
);
module.exports = model('joinToCreateChannels', joinToCreateChannelsSchema)