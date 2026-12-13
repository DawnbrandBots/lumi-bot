export type TDiscord = {
    readonly isGuildTextChannel: (arg: { readonly guildId: string; readonly channelId: string }) => Promise<boolean>;
    readonly roleExists: (arg: { readonly guildId: string; readonly roleId: string }) => Promise<boolean>;
};
