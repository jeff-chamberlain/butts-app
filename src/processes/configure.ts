import { REST, Routes } from "discord.js";
import { DISCORD_CLIENT_ID, DISCORD_TOKEN } from "../config/env";
import { commands } from "../actions/commands";

export async function configure() {
    const rest = new REST().setToken(DISCORD_TOKEN);

    try {
		console.log(`Started refreshing ${commands.size} application (/) commands.`);

		const commandsData = commands.map(command => command.data.toJSON());
		await rest.put(
			Routes.applicationCommands(DISCORD_CLIENT_ID),
			{ body: commandsData },
		);

		console.log(`Successfully reloaded ${commands.size} application (/) commands.`);
	} catch (error) {
		// And of course, make sure you catch and log any errors!
		console.error(error);
	}
};