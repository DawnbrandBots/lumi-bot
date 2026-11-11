import {
    channelMention,
    codeBlock,
    inlineCode,
    MessageFlags,
    roleMention,
    type InteractionReplyOptions,
} from "discord.js";
import { ADMIN_LFG_ROLE_LIMIT } from "../../../../application/admin/constants.ts";
import type { TAdminResult } from "../../../../application/admin/types.ts";
import { EAdminResultKind } from "../../../../application/admin/types.ts";
import { ADMIN_LFG_ROLE_NO_VALUE } from "../../commands/admin/constants.ts";
import { LFG_COMMAND_NAME, LFG_PING_SUBCOMMAND_NAME } from "../../commands/lfg/constants.ts";
import { createErrorMessage, createNeutralMessage, createPositiveMessage } from "../../message.ts";
import formatChannel from "./formatChannel.ts";
import formatRoles from "./formatRoles.ts";
import formatRolePingCooldown from "./formatRolePingCooldown.ts";

export default function mapAdminResultToMessage(result: TAdminResult) {
    switch (result.kind) {
        case EAdminResultKind.LFG_CHANNEL_SET:
            return createPositiveMessage<InteractionReplyOptions>({
                embed: {
                    description: `LFG messages will be posted in ${channelMention(result.value.channel)}.`,
                },
                flags: [MessageFlags.Ephemeral],
            });
        case EAdminResultKind.LFG_CHANNEL_CLEARED:
            return createPositiveMessage<InteractionReplyOptions>({
                embed: {
                    description: "LFG messages are now only visible by command users.",
                },
                flags: [MessageFlags.Ephemeral],
            });
        case EAdminResultKind.LFG_ROLE_PING_COOLDOWN_SET:
            return createPositiveMessage<InteractionReplyOptions>({
                embed: {
                    description: `LFG pingable roles can be pinged every ${formatRolePingCooldown(result.value.minutes)}.`,
                },
                flags: [MessageFlags.Ephemeral],
            });
        case EAdminResultKind.LFG_ROLE_PING_COOLDOWN_CLEARED:
            return createPositiveMessage<InteractionReplyOptions>({
                embed: {
                    description: "LFG role ping cooldown value was cleared.",
                },
                flags: [MessageFlags.Ephemeral],
            });
        case EAdminResultKind.LFG_ROLE_ADDED:
            return createPositiveMessage<InteractionReplyOptions>({
                embed: {
                    description: `${roleMention(result.value.role)} can now be pinged by ${inlineCode(`${LFG_COMMAND_NAME} ${LFG_PING_SUBCOMMAND_NAME}`)}.`,
                },
                flags: [MessageFlags.Ephemeral],
            });
        case EAdminResultKind.LFG_ROLE_REMOVED:
            return createPositiveMessage<InteractionReplyOptions>({
                embed: {
                    description: `${roleMention(result.value.role)} can no longer be pinged by ${codeBlock(`${LFG_COMMAND_NAME} ${LFG_PING_SUBCOMMAND_NAME}`)}.`,
                },
                flags: [MessageFlags.Ephemeral],
            });
        case EAdminResultKind.LFG_ROLE_ALREADY_EXISTS:
            return createErrorMessage<InteractionReplyOptions>({
                embed: {
                    description: `${roleMention(result.value.role)} is already a pingable role.`,
                },
                flags: [MessageFlags.Ephemeral],
            });
        case EAdminResultKind.LFG_ROLE_NOT_FOUND:
            return createErrorMessage<InteractionReplyOptions>({
                embed: {
                    description: `${roleMention(result.value.role)} is not a pingable role.`,
                },
                flags: [MessageFlags.Ephemeral],
            });
        case EAdminResultKind.LFG_ROLE_LIMIT_REACHED:
            return createErrorMessage<InteractionReplyOptions>({
                embed: {
                    description: `Servers can configure up to ${ADMIN_LFG_ROLE_LIMIT} LFG pingable roles.`,
                },
                flags: [MessageFlags.Ephemeral],
            });
        case EAdminResultKind.LFG_ROLE_CANNOT_BE_EVERYONE:
            return createErrorMessage<InteractionReplyOptions>({
                embed: {
                    description: "`@everyone` cannot be configured as an LFG pingable role.",
                },
                flags: [MessageFlags.Ephemeral],
            });
        case EAdminResultKind.LFG_GET_CONFIG:
            return createNeutralMessage<InteractionReplyOptions>({
                embed: {
                    fields: [
                        { name: "Channel", value: formatChannel(result.value?.lfgChannel) },
                        {
                            name: "Roles",
                            value: formatRoles(result.value?.lfgRoles.map((lfgRole) => lfgRole.role)),
                        },
                        {
                            name: "Role ping cooldown",
                            value: formatRolePingCooldown(result.value?.lfgRolePingCooldownMinutes),
                        },
                    ],
                },
                flags: [MessageFlags.Ephemeral],
            });
        case EAdminResultKind.LFG_GET_ROLE_CONFIG:
            return createNeutralMessage<InteractionReplyOptions>({
                embed: {
                    description: result.value ? roleMention(result.value.role) : ADMIN_LFG_ROLE_NO_VALUE,
                },
                flags: [MessageFlags.Ephemeral],
            });
    }
}
