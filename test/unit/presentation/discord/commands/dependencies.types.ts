import type { ChatInputCommandInteraction } from "discord.js";
import type { TAdminUseCases } from "../../../../../src/application/admin/useCases.types.ts";
import type { TLfgUseCases } from "../../../../../src/application/lfg/useCases.types.ts";
import { COMMANDS } from "../../../../../src/composition/presentation/commands.ts";

declare const interaction: ChatInputCommandInteraction & { readonly guildId: string };
declare const getGuildConfig: TAdminUseCases["getGuildConfig"];
declare const createRoom: TLfgUseCases["createRoom"];
declare const changeRoomCode: TLfgUseCases["changeRoomCode"];

// Raw commands require only the use cases they call themselves.
void COMMANDS.lfg.create({ useCases: { lfg: { createRoom } } }, interaction);
void COMMANDS["lfg-manage"]["change-code"]({ useCases: { lfg: { changeRoomCode } } }, interaction);
void COMMANDS.admin.lfg.show({ useCases: { admin: { getGuildConfig } } }, interaction);

// @ts-expect-error -- The command still needs its createRoom use case.
void COMMANDS.lfg.create({ useCases: { admin: { getGuildConfig } } }, interaction);
void COMMANDS["lfg-manage"]["change-code"](
    // @ts-expect-error -- Management commands retain their own operation rather than another command's operation.
    { useCases: { lfg: { createRoom } } },
    interaction,
);
// @ts-expect-error -- The admin command requires getGuildConfig.
void COMMANDS.admin.lfg.show({ useCases: { admin: {} } }, interaction);
