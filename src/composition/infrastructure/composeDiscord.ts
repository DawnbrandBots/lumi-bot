import type { Client } from "discord.js";
import type { PickDeep, ReadonlyDeep } from "type-fest";
import type { TDiscord } from "../../application/discord/types.ts";
import isGuildTextChannel from "../../infrastructure/discord/isGuildTextChannel.ts";
import roleExists from "../../infrastructure/discord/roleExists.ts";

export default function composeDiscord(
    client: ReadonlyDeep<PickDeep<Client, "channels.fetch" | "guilds.fetch">>,
): TDiscord {
    return {
        isGuildTextChannel: (arg) => isGuildTextChannel({ ...arg, client }),
        roleExists: (arg) => roleExists({ ...arg, client }),
    };
}
