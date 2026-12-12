import { PermissionFlagsBits, type CacheType, type ChatInputCommandInteraction } from "discord.js";
import type { TGuildCommandInteraction } from "../types.ts";
import { EAdminCommandResultKind, type TAdminCommandOutcome } from "./outcome.types.ts";

export async function runWithAdminPermission(arg: {
    readonly interaction: ChatInputCommandInteraction<CacheType>;
    readonly run: (interaction: TGuildCommandInteraction) => Promise<TAdminCommandOutcome>;
}): Promise<TAdminCommandOutcome> {
    if (!arg.interaction.inGuild()) {
        return { kind: EAdminCommandResultKind.NOT_IN_GUILD };
    }

    if (!arg.interaction.memberPermissions?.has(PermissionFlagsBits.ManageGuild)) {
        return { kind: EAdminCommandResultKind.MISSING_PERMISSION };
    }

    return arg.run(arg.interaction);
}
