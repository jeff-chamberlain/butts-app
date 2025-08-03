import { Collection } from "discord.js";
import { utilityCommands } from "./utility";
import { Command } from "./types";

const commandExports = [...utilityCommands];
const commands = new Collection<string, Command>();

for (const command of commandExports) {
    commands.set(command.data.name, command);
}

export { commands };