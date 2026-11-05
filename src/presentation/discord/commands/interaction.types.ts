import type { ChannelType, ChatInputCommandInteraction, InteractionReplyOptions, TextChannel } from "discord.js";
import type { IUser } from "../../../domain/lfg/models/user.types.ts";

type TOptionGetter<Value> = {
    (name: string, required: true): Value;
    (name: string, required?: false): Value | null;
    (name: string, required: boolean): Value | null;
};

export type TCommandOptions = Pick<
    ChatInputCommandInteraction["options"],
    "getString" | "getBoolean" | "getInteger"
> & {
    readonly getUser: TOptionGetter<IUser>;
    readonly getRole: TOptionGetter<{ readonly id: string }>;
    readonly getChannel: TOptionGetter<{ readonly id: string; readonly type: ChannelType }>;
};

export type TCommandChannel =
    | { readonly type: ChannelType.GuildText; send(message: Parameters<TextChannel["send"]>[0]): Promise<unknown> }
    | { readonly type: Exclude<ChannelType, ChannelType.GuildText> };

export type TCommandGuild = {
    readonly channels: { fetch(id: string): Promise<TCommandChannel | null> };
    readonly roles: { fetch(id: string): Promise<{ readonly id: string } | null> };
};

/** The successful Discord guild check also narrows the command-specific interaction fields. */
export interface TGuildInteractionGuard<GuildInteraction = { readonly guildId: string }> {
    readonly guildId: string | null;
    inGuild(): this is this & GuildInteraction & { readonly guildId: string };
}

/** Fields available to command contracts; individual handlers select only the paths they consume. */
export type TCommandInteraction = {
    readonly guildId: string;
    readonly channelId: string;
    readonly user: IUser;
    readonly options: TCommandOptions;
    readonly guild: TCommandGuild | null;
    readonly memberPermissions: { has(permission: bigint): boolean } | null;
    reply(message: InteractionReplyOptions): Promise<unknown>;
    followUp(message: InteractionReplyOptions): Promise<unknown>;
};

export type TUncheckedGuildInteraction<Interaction> = Omit<Interaction, "guildId"> &
    TGuildInteractionGuard<Interaction>;
