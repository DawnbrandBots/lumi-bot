import type { ChatInputCommandInteraction } from "discord.js";
import type { TAdminGuildConfig } from "../../../application/admin/types.ts";
import type { TAdminCommandOutcome } from "../../../presentation/discord/commands/admin/outcome.types.ts";
import type { TGuildCommandInteraction } from "../../../presentation/discord/commands/types.ts";
import type { TLfgPresentationResult } from "../../../presentation/discord/commands/types/lfg.types.ts";
import type { TCommandConfig } from "./config.types.ts";
import type { ECommandKind } from "./kinds.ts";
import type routeAdminLfgChannel from "./routing/routeAdminLfgChannel.ts";
import type routeAdminLfgRole from "./routing/routeAdminLfgRole.ts";
import type routeAdminLfgRolePingCooldown from "./routing/routeAdminLfgRolePingCooldown.ts";
import type { EUseCase, TUseCaseResults } from "./useCases.ts";

type TAdminConfig<Route extends { readonly kind: string } = never> = TCommandConfig<
    TGuildCommandInteraction,
    TAdminCommandOutcome,
    undefined,
    Route
>;
type TLfgConfig = TCommandConfig<TGuildCommandInteraction, TLfgPresentationResult, TAdminGuildConfig | null>;
type TSearchConfig = TCommandConfig<ChatInputCommandInteraction, TUseCaseResults[EUseCase.SEARCH_RESOLVE_SEARCH_INPUT]>;
type TPublicConfig<Kind extends "HELP" | "LINKS"> = TCommandConfig<
    ChatInputCommandInteraction,
    { readonly kind: Kind }
>;

export type TCommandConfigRegistry = {
    readonly [ECommandKind.ADMIN_CHANNEL]: TAdminConfig<ReturnType<typeof routeAdminLfgChannel>>;
    readonly [ECommandKind.ADMIN_ROLE]: TAdminConfig<ReturnType<typeof routeAdminLfgRole>>;
    readonly [ECommandKind.ADMIN_ROLE_PING_COOLDOWN]: TAdminConfig<ReturnType<typeof routeAdminLfgRolePingCooldown>>;
    readonly [ECommandKind.ADMIN_SHOW]: TAdminConfig;
    readonly [ECommandKind.LFG_PING_ROOM]: TLfgConfig;
    readonly [ECommandKind.LFG_CREATE]: TLfgConfig;
    readonly [ECommandKind.LFG_CHANGE_CODE]: TLfgConfig;
    readonly [ECommandKind.LFG_JOIN]: TLfgConfig;
    readonly [ECommandKind.LFG_TRANSFER]: TLfgConfig;
    readonly [ECommandKind.LFG_KICK]: TLfgConfig;
    readonly [ECommandKind.LFG_LEAVE]: TLfgConfig;
    readonly [ECommandKind.LFG_DISBAND]: TLfgConfig;
    readonly [ECommandKind.LFG_STATUS]: TLfgConfig;
    readonly [ECommandKind.LFG_HELP]: TLfgConfig;
    readonly [ECommandKind.LFG_PING]: TLfgConfig;
    readonly [ECommandKind.LFG_MANAGE_PING_ROOM]: TLfgConfig;
    readonly [ECommandKind.LFG_MANAGE_CREATE]: TLfgConfig;
    readonly [ECommandKind.LFG_MANAGE_MOVE]: TLfgConfig;
    readonly [ECommandKind.LFG_MANAGE_SWAP]: TLfgConfig;
    readonly [ECommandKind.LFG_MANAGE_CHANGE_CODE]: TLfgConfig;
    readonly [ECommandKind.LFG_MANAGE_KICK]: TLfgConfig;
    readonly [ECommandKind.LFG_MANAGE_TRANSFER]: TLfgConfig;
    readonly [ECommandKind.LFG_MANAGE_DISBAND]: TLfgConfig;
    readonly [ECommandKind.SEARCH]: TSearchConfig;
    readonly [ECommandKind.HELP]: TPublicConfig<"HELP">;
    readonly [ECommandKind.LINKS]: TPublicConfig<"LINKS">;
};
