import { ELfgResultKind } from "../../../../application/lfg/types.ts";
import type { TLfgCommandBase } from "./types.ts";

export const pingRoom: TLfgCommandBase<"useCases.lfg.pingCurrentRoom" | "useCases.admin.getGuildConfig", "ping-room"> =
    async function (arg, input) {
        const config = await arg.useCases.admin.getGuildConfig({ guildId: input.interaction.guildId });
        if (!config.value?.lfgChannel) {
            return { kind: ELfgResultKind.LFG_CHANNEL_NOT_FOUND };
        }
        return arg.useCases.lfg.pingCurrentRoom({ guildId: input.interaction.guildId, user: input.interaction.user });
    };
