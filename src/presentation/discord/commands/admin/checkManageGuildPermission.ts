import { PermissionFlagsBits, type ChatInputCommandInteraction } from "discord.js";
import admin from "../../mappers/admin.ts";
import type { TCommandAccess } from "../types.ts";
import { EAdminCommandResultKind } from "./outcome.types.ts";

export default function checkManageGuildPermission(
    interaction: ChatInputCommandInteraction,
): TCommandAccess<ChatInputCommandInteraction> {
    if (!interaction.memberPermissions?.has(PermissionFlagsBits.ManageGuild)) {
        return { allowed: false, reply: admin({ kind: EAdminCommandResultKind.MISSING_PERMISSION }) };
    }
    return { allowed: true, interaction };
}
