import { type TRunWithGuildArg, runWithGuild } from "../utils/runWithGuild.ts";
import type { TLfgResponseContext } from "../responders/planLfgResponse.ts";
import planLfgResponse from "../responders/planLfgResponse.ts";
import ELfgCommandResultKind from "./lfg/resultKinds.ts";

export function runLfgManageWithGuild<Interaction, Extras extends TLfgResponseContext>(
    arg: Omit<TRunWithGuildArg<Interaction, Extras>, "notInGuildPlan">,
) {
    return runWithGuild<Interaction, Extras>({
        ...arg,
        notInGuildPlan: () =>
            planLfgResponse({
                guildConfig: null,
                interaction: arg.interaction,
                result: { kind: ELfgCommandResultKind.NOT_IN_GUILD, scope: "lfgManage" },
            }),
    });
}
