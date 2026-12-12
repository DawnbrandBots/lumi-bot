import type { lfgCommandCommandRegistrationData } from "../../../../../src/presentation/discord/commandRegistrationData/lfg.ts";
import { kick } from "../../../../../src/presentation/discord/commands/lfg/kick.ts";
import type { TLfgFeatureCommand } from "../../../../../src/presentation/discord/commands/lfg/types.ts";
import type { TCommandOptionHandlers } from "../../../../../src/presentation/discord/commands/options.types.ts";

type TLfgRoutes = TCommandOptionHandlers<typeof lfgCommandCommandRegistrationData, TLfgFeatureCommand<never>>;

export const wrongRoute = {
    // @ts-expect-error The kick handler requires a player, while join receives a room code.
    join: kick,
} satisfies Pick<TLfgRoutes, "join">;
