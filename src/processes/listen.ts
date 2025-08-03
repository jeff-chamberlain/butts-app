import { Client, Events, GatewayIntentBits } from 'discord.js';
import { DISCORD_TOKEN } from '../config/env';
import { onInteractionCreate } from '../events/interactionCreate';
import { onReady } from '../events/ready';
import { onError } from '../events/error';
import { onMessageCreate } from '../events/messageCreate';


export function listen () {

    const intents = [GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
		GatewayIntentBits.MessageContent];
    // Create a new client instance
    const client = new Client({ intents });

    client.once(Events.ClientReady, onReady);
    client.on(Events.Error, onError);
    client.on(Events.InteractionCreate, onInteractionCreate);
    client.on(Events.MessageCreate, onMessageCreate);

    // Login to Discord with your client's token
    client.login(DISCORD_TOKEN);
}