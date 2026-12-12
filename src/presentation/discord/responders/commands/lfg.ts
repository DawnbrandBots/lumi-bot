import type { TGuildCommandInteraction, TOutcomeResponder } from "../../commands/types.ts";
import type { TLfgPresentationResult } from "../../commands/types/lfg.types.ts";
import { lfgResponder } from "../lfg.ts";

export default async function lfg(
    arg: Parameters<TOutcomeResponder<TGuildCommandInteraction, TLfgPresentationResult>>[0],
): Promise<void> {
    const { value: guildConfig } = await arg.dependencies.useCases.admin.getGuildConfig({
        guildId: arg.interaction.guildId,
    });
    await lfgResponder({ guildConfig, interaction: arg.interaction, result: arg.outcome });
}
