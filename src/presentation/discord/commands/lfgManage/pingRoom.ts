import { ELfgResultKind } from "../../../../application/lfg/types.ts";
import { LFG_CODE_OPTION_NAME } from "../lfg/constants.ts";
import type { TLfgManageCommandBase } from "./types.ts";

export const pingRoom: TLfgManageCommandBase<"useCases.lfg.pingRoom" | "useCases.admin.getGuildConfig", "ping-room"> =
    async function (arg, input) {
        const config = await arg.useCases.admin.getGuildConfig({ guildId: input.interaction.guildId });
        if (!config.value?.lfgChannel) {
            return { kind: ELfgResultKind.LFG_CHANNEL_NOT_FOUND };
        }
        return arg.useCases.lfg.pingRoom({
            guildId: input.interaction.guildId,
            code: input.options[LFG_CODE_OPTION_NAME],
        });
    };
