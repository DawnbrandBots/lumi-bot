import type { TGuildCommandInteraction, TOutcomePlanner } from "../../commands/types.ts";
import type { TLfgPresentationResult } from "../../commands/types/lfg.types.ts";
import planLfg from "../lfg.ts";

export default async function lfg(
    arg: Parameters<TOutcomePlanner<TGuildCommandInteraction, TLfgPresentationResult>>[0],
) {
    const { value: guildConfig } = await arg.dependencies.useCases.admin.getGuildConfig({
        guildId: arg.interaction.guildId,
    });
    return planLfg({ guildConfig, interaction: arg.interaction, result: arg.outcome, showResponse: arg.showResponse });
}
