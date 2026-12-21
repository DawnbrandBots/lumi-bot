import announceLfgResult from "../../../presentation/discord/utils/announceLfgResult.ts";
import type { PickDeep } from "type-fest";
import type {
    TCommandArgs,
    TCommandRunHandler,
    TGuildCommandInteraction,
} from "../../../presentation/discord/commands/types.ts";
import type { TLfgPresentationResult } from "../../../presentation/discord/commands/types/lfg.types.ts";
import { lfgResponder } from "../../../presentation/discord/responders/lfg.ts";
import { runWithGuild } from "../../../presentation/discord/utils/runWithGuild.ts";
import type { MaybePromise } from "../../../utils/types.ts";

type TLfgCommand<Dependencies> = (
    arg: Dependencies,
    interaction: TGuildCommandInteraction,
) => MaybePromise<TLfgPresentationResult>;

export default function withLfgResponse<Dependencies>(
    command: TLfgCommand<Dependencies>,
): TCommandRunHandler<Dependencies & PickDeep<TCommandArgs, "useCases.admin.getGuildConfig">> {
    return (arg, interaction) =>
        runWithGuild({
            interaction,
            run: async (guildInteraction) => {
                const configResult = await arg.useCases.admin.getGuildConfig({ guildId: guildInteraction.guildId });
                const result = await command(arg, guildInteraction);
                void announceLfgResult({
                    interaction: guildInteraction,
                    channelId: configResult.value?.lfgChannel,
                    result,
                });
                await lfgResponder({
                    guildConfig: configResult.value,
                    interaction: guildInteraction,
                    result,
                });
            },
        });
}
