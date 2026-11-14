import { type TRunWithGuildArg, runWithGuild } from "../utils/runWithGuild.ts";
import type { TLfgResponseContext } from "../responders/planLfgResponse.ts";
import planLfgResponse from "../responders/planLfgResponse.ts";
import ELfgCommandResultKind from "./lfg/resultKinds.ts";
import { lfgCommandCommandRegistrationData } from "../commandRegistrationData/lfg.ts";

export function runLfgWithGuild<Interaction, Extras extends TLfgResponseContext>(
    arg: Omit<TRunWithGuildArg<Interaction, Extras>, "notInGuildPlan" | "registrationData">,
) {
    return runWithGuild<Interaction, Extras>({
        ...arg,
        registrationData: lfgCommandCommandRegistrationData,
        notInGuildPlan: () =>
            planLfgResponse({
                guildConfig: null,
                interaction: arg.interaction,
                result: { kind: ELfgCommandResultKind.NOT_IN_GUILD, scope: "lfg" },
            }),
    });
}
