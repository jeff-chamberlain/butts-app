import { Message, OmitPartialGroupDMChannel, userMention } from "discord.js";

export function onMessageCreate( message: OmitPartialGroupDMChannel<Message<boolean>>) {
    console.log(`Channel: ${message.channel}, Author: ${message.author}, Guild: ${message.guild}, Content: ${message.content}`);
    message.reply({
        content: `${userMention(message.author.id)} butts`
    });
}