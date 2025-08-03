import { CacheType, Interaction } from "discord.js";
import { commandHandler } from "../actions/handlers";

export function onInteractionCreate(interaction: Interaction<CacheType>) {
    if (interaction.isChatInputCommand()) {
        Promise.all([
            commandHandler(interaction)
        ]).catch((err) => {
            console.error(err);
        });
    }
}