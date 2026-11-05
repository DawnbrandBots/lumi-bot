import { ChannelType, type ChatInputCommandInteraction } from "discord.js";
import { vi } from "vitest";
import type { TAdminUseCases } from "../../../../../src/application/admin/useCases.types.ts";
import type { TLfgUseCases } from "../../../../../src/application/lfg/useCases.types.ts";
import { COMMANDS } from "../../../../../src/composition/presentation/commands.ts";
import type { TCommandChannel } from "../../../../../src/presentation/discord/commands/interaction.types.ts";
import { inGuild } from "../../../../utils/inGuild.ts";

declare const getGuildConfig: TAdminUseCases["getGuildConfig"];
declare const createRoom: TLfgUseCases["createRoom"];
declare const sdkInteraction: ChatInputCommandInteraction;
const interaction = {
    guildId: "guild",
    inGuild,
    channelId: "channel",
    user: { id: "caller" },
    guild: null,
    options: { getString: vi.fn().mockReturnValue("room"), getBoolean: vi.fn().mockReturnValue(false) },
    reply: vi.fn(),
};
void COMMANDS.lfg.create({ useCases: { admin: { getGuildConfig }, lfg: { createRoom } } }, interaction);
void COMMANDS.lfg.create({ useCases: { admin: { getGuildConfig }, lfg: { createRoom } } }, sdkInteraction);

// A caller cannot omit fields used by the command or its wrapper.
const { user, ...withoutUser } = interaction;
void user;
// @ts-expect-error -- createRoom needs the caller, even with all wrapper fields present.
void COMMANDS.lfg.create({ useCases: { admin: { getGuildConfig }, lfg: { createRoom } } }, withoutUser);

const { reply, ...withoutReply } = interaction;
void reply;
// @ts-expect-error -- The wrapper needs to reply even though createRoom itself does not.
void COMMANDS.lfg.create({ useCases: { admin: { getGuildConfig }, lfg: { createRoom } } }, withoutReply);

// Required option getters retain their non-null return guarantee.
const invalidOptions: Parameters<typeof COMMANDS.lfg.create>[1]["options"] = {
    getBoolean: () => false,
    // @ts-expect-error -- A required string option cannot return null.
    getString: () => null,
};
void invalidOptions;

// Nested Discord results expose only the fields the consumers need.
const textChannel: TCommandChannel = {
    type: ChannelType.GuildText,
    send: () => Promise.resolve(),
};
declare const pingDependencies: Parameters<typeof COMMANDS.lfg.ping>[0];
void COMMANDS.lfg.ping(pingDependencies, {
    ...interaction,
    guild: {
        channels: { fetch: () => Promise.resolve(textChannel) },
        roles: { fetch: () => Promise.resolve({ id: "role" }) },
    },
    options: { getBoolean: () => false, getRole: () => ({ id: "role" }) },
});

const voiceChannel: TCommandChannel = { type: ChannelType.GuildVoice };
void voiceChannel;
// @ts-expect-error -- Text channels must support publishing a message.
const invalidTextChannel: TCommandChannel = { type: ChannelType.GuildText };
void invalidTextChannel;
