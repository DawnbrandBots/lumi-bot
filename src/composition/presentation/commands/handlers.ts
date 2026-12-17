import type { TCommandRunHandler } from "../../../presentation/discord/commands/types.ts";
import { COMMAND_CONFIGS } from "../commands.ts";
import compileGuildCommand from "./compileGuildCommand.ts";
import compilePublicCommand from "./compilePublicCommand.ts";
import { ECommandKind } from "./kinds.ts";

export const COMMAND_HANDLERS: Readonly<Record<ECommandKind, TCommandRunHandler>> = {
    [ECommandKind.ADMIN_CHANNEL]: compileGuildCommand(COMMAND_CONFIGS[ECommandKind.ADMIN_CHANNEL]),
    [ECommandKind.ADMIN_ROLE]: compileGuildCommand(COMMAND_CONFIGS[ECommandKind.ADMIN_ROLE]),
    [ECommandKind.ADMIN_ROLE_PING_COOLDOWN]: compileGuildCommand(
        COMMAND_CONFIGS[ECommandKind.ADMIN_ROLE_PING_COOLDOWN],
    ),
    [ECommandKind.ADMIN_SHOW]: compileGuildCommand(COMMAND_CONFIGS[ECommandKind.ADMIN_SHOW]),
    [ECommandKind.LFG_PING_ROOM]: compileGuildCommand(COMMAND_CONFIGS[ECommandKind.LFG_PING_ROOM]),
    [ECommandKind.LFG_CREATE]: compileGuildCommand(COMMAND_CONFIGS[ECommandKind.LFG_CREATE]),
    [ECommandKind.LFG_CHANGE_CODE]: compileGuildCommand(COMMAND_CONFIGS[ECommandKind.LFG_CHANGE_CODE]),
    [ECommandKind.LFG_JOIN]: compileGuildCommand(COMMAND_CONFIGS[ECommandKind.LFG_JOIN]),
    [ECommandKind.LFG_TRANSFER]: compileGuildCommand(COMMAND_CONFIGS[ECommandKind.LFG_TRANSFER]),
    [ECommandKind.LFG_KICK]: compileGuildCommand(COMMAND_CONFIGS[ECommandKind.LFG_KICK]),
    [ECommandKind.LFG_LEAVE]: compileGuildCommand(COMMAND_CONFIGS[ECommandKind.LFG_LEAVE]),
    [ECommandKind.LFG_DISBAND]: compileGuildCommand(COMMAND_CONFIGS[ECommandKind.LFG_DISBAND]),
    [ECommandKind.LFG_STATUS]: compileGuildCommand(COMMAND_CONFIGS[ECommandKind.LFG_STATUS]),
    [ECommandKind.LFG_HELP]: compileGuildCommand(COMMAND_CONFIGS[ECommandKind.LFG_HELP]),
    [ECommandKind.LFG_PING]: compileGuildCommand(COMMAND_CONFIGS[ECommandKind.LFG_PING]),
    [ECommandKind.LFG_MANAGE_PING_ROOM]: compileGuildCommand(COMMAND_CONFIGS[ECommandKind.LFG_MANAGE_PING_ROOM]),
    [ECommandKind.LFG_MANAGE_CREATE]: compileGuildCommand(COMMAND_CONFIGS[ECommandKind.LFG_MANAGE_CREATE]),
    [ECommandKind.LFG_MANAGE_MOVE]: compileGuildCommand(COMMAND_CONFIGS[ECommandKind.LFG_MANAGE_MOVE]),
    [ECommandKind.LFG_MANAGE_SWAP]: compileGuildCommand(COMMAND_CONFIGS[ECommandKind.LFG_MANAGE_SWAP]),
    [ECommandKind.LFG_MANAGE_CHANGE_CODE]: compileGuildCommand(COMMAND_CONFIGS[ECommandKind.LFG_MANAGE_CHANGE_CODE]),
    [ECommandKind.LFG_MANAGE_KICK]: compileGuildCommand(COMMAND_CONFIGS[ECommandKind.LFG_MANAGE_KICK]),
    [ECommandKind.LFG_MANAGE_TRANSFER]: compileGuildCommand(COMMAND_CONFIGS[ECommandKind.LFG_MANAGE_TRANSFER]),
    [ECommandKind.LFG_MANAGE_DISBAND]: compileGuildCommand(COMMAND_CONFIGS[ECommandKind.LFG_MANAGE_DISBAND]),
    [ECommandKind.SEARCH]: compilePublicCommand(COMMAND_CONFIGS[ECommandKind.SEARCH]),
    [ECommandKind.HELP]: compilePublicCommand(COMMAND_CONFIGS[ECommandKind.HELP]),
    [ECommandKind.LINKS]: compilePublicCommand(COMMAND_CONFIGS[ECommandKind.LINKS]),
};
