import ELfgCommandResultKind from "./resultKinds.ts";
import type { TLfgCommandBase } from "./types.ts";

export const pingRoom: TLfgCommandBase<
    "useCases.lfg.pingCurrentRoom" | "useCases.admin.getGuildConfig",
    "guildId" | "user"
> = async function (arg, interaction) {
    const config = await arg.useCases.admin.getGuildConfig({ guildId: interaction.guildId });
    if (!config.value?.lfgChannel) {
        return { kind: ELfgCommandResultKind.LFG_CHANNEL_NOT_FOUND };
    }
    return {
        kind: ELfgCommandResultKind.APPLICATION_RESULT,
        result: await arg.useCases.lfg.pingCurrentRoom({ guildId: interaction.guildId, user: interaction.user }),
    };
};
