import { ApplicationCommandOptionType, type ChatInputCommandInteraction } from "discord.js";

type TReadOption = {
    readonly resolver: ChatInputCommandInteraction["options"];
    readonly name: string;
};

export const OPTION_GETTERS = {
    [ApplicationCommandOptionType.String]: (arg: TReadOption) => arg.resolver.getString(arg.name, false),
    [ApplicationCommandOptionType.Integer]: (arg: TReadOption) => arg.resolver.getInteger(arg.name, false),
    [ApplicationCommandOptionType.Number]: (arg: TReadOption) => arg.resolver.getNumber(arg.name, false),
    [ApplicationCommandOptionType.Boolean]: (arg: TReadOption) => arg.resolver.getBoolean(arg.name, false),
    [ApplicationCommandOptionType.User]: (arg: TReadOption) => arg.resolver.getUser(arg.name, false),
    [ApplicationCommandOptionType.Role]: (arg: TReadOption) => arg.resolver.getRole(arg.name, false),
    [ApplicationCommandOptionType.Channel]: (arg: TReadOption) => arg.resolver.getChannel(arg.name, false),
    [ApplicationCommandOptionType.Mentionable]: (arg: TReadOption) => arg.resolver.getMentionable(arg.name, false),
    [ApplicationCommandOptionType.Attachment]: (arg: TReadOption) => arg.resolver.getAttachment(arg.name, false),
} as const satisfies Record<
    Exclude<
        ApplicationCommandOptionType,
        ApplicationCommandOptionType.Subcommand | ApplicationCommandOptionType.SubcommandGroup
    >,
    (arg: TReadOption) => unknown
>;
