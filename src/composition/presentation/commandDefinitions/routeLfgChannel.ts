import { ChannelType } from "discord.js";
import { ADMIN_ACTION_CLEAR, ADMIN_ACTION_SET } from "../../../presentation/discord/commands/admin/constants.ts";
import type { TInputAtRoute } from "../commandDefinitions.ts";
import { EAdminRouteKind } from "./adminRouteKind.ts";

type TChannelInput = TInputAtRoute<readonly ["admin", "lfg", "channel"]>;
type TChannelOptions = TChannelInput["options"];
type TTextChannel = NonNullable<TChannelOptions["channel"]> & { readonly type: ChannelType.GuildText };

const hasTextChannel = (options: TChannelOptions): options is TChannelOptions & { readonly channel: TTextChannel } =>
    options.channel?.type === ChannelType.GuildText;
const hasNoChannel = (options: TChannelOptions): options is TChannelOptions & { readonly channel: null } =>
    options.channel === null;

export default function routeLfgChannel(input: TChannelInput) {
    const { action, channel } = input.options;

    if (channel && channel.type !== ChannelType.GuildText) {
        return { ...input, kind: EAdminRouteKind.INVALID_CHANNEL_TYPE } as const;
    }
    if (action !== null && action !== ADMIN_ACTION_SET && action !== ADMIN_ACTION_CLEAR) {
        return { ...input, kind: EAdminRouteKind.INVALID_ACTION } as const;
    }
    if (hasNoChannel(input.options)) {
        if (action === null) {
            return { ...input, kind: EAdminRouteKind.HELP } as const;
        }
        if (action === ADMIN_ACTION_CLEAR) {
            return { ...input, options: input.options, kind: EAdminRouteKind.CLEAR } as const;
        }
        return { ...input, kind: EAdminRouteKind.MISSING_VALUE } as const;
    }
    if (action === ADMIN_ACTION_SET && hasTextChannel(input.options)) {
        return { ...input, options: input.options, kind: EAdminRouteKind.SET } as const;
    }
    return { ...input, kind: EAdminRouteKind.INVALID_OPTIONS } as const;
}
