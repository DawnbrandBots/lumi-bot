import type { Client } from "discord.js";
import type { PickDeep, ReadonlyDeep } from "type-fest";

export default async function roleExists(
    arg: ReadonlyDeep<{ client: PickDeep<Client, "guilds.fetch">; guildId: string; roleId: string }>,
): Promise<boolean> {
    const guild = await arg.client.guilds.fetch(arg.guildId);
    return (await guild.roles.fetch(arg.roleId)) !== null;
}
