import type { ChatInputCommandInteraction } from "discord.js";
import type { TAdminUseCases } from "../../../../../src/application/admin/useCases.types.ts";
import type { TLfgUseCases } from "../../../../../src/application/lfg/useCases.types.ts";
import { COMMANDS } from "../../../../../src/composition/presentation/commands.ts";

declare const interaction: ChatInputCommandInteraction;
declare const getGuildConfig: TAdminUseCases["getGuildConfig"];
declare const createRoom: TLfgUseCases["createRoom"];
declare const changeRoomCode: TLfgUseCases["changeRoomCode"];

// Registered handlers retain their command dependencies and add the wrapper's dependencies.
void COMMANDS.lfg.create({ useCases: { admin: { getGuildConfig }, lfg: { createRoom } } }, interaction);
void COMMANDS["lfg-manage"]["change-code"](
    { useCases: { admin: { getGuildConfig }, lfg: { changeRoomCode } } },
    interaction,
);
void COMMANDS.admin.lfg.show({ useCases: { admin: { getGuildConfig } } }, interaction);

// @ts-expect-error -- The LFG wrapper needs guild configuration even when createRoom is provided.
void COMMANDS.lfg.create({ useCases: { lfg: { createRoom } } }, interaction);
// @ts-expect-error -- Wrapper dependencies do not replace the inner command's dependencies.
void COMMANDS.lfg.create({ useCases: { admin: { getGuildConfig } } }, interaction);
void COMMANDS["lfg-manage"]["change-code"](
    // @ts-expect-error -- Management commands retain their own operation rather than another command's operation.
    { useCases: { admin: { getGuildConfig }, lfg: { createRoom } } },
    interaction,
);
// @ts-expect-error -- Admin permission wrapping preserves the command's dependency requirement.
void COMMANDS.admin.lfg.show({ useCases: { admin: {} } }, interaction);
