// import { ChannelType } from "discord.js";
// import { describe, expect, test, vi } from "vitest";
// import { EAdminResultKind } from "../../../../../src/application/admin/types.ts";
// import type { TAdminUseCases } from "../../../../../src/application/admin/useCases.types.ts";
// import { GUILD_ID, getInteractionFixture } from "./fixtures.ts";

// const CHANNEL_ID = "channel-1";

// describe("/admin lfg channel", () => {
//     test("handles lfg channel", async () => {
//         const setLfgChannel = vi.fn<TAdminUseCases["setLfgChannel"]>().mockResolvedValue({
//             kind: EAdminResultKind.LFG_CHANNEL_SET,
//             value: { channel: CHANNEL_ID },
//         });
//         const { interaction } = getInteractionFixture({
//             action: "set",
//             channel: { id: CHANNEL_ID, type: ChannelType.GuildText },
//         });

//         await runCommand(
//             {
//                 useCases: {
//                     admin: {
//                         clearLfgChannel: vi.fn(),
//                         getGuildConfig: vi
//                             .fn<TAdminUseCases["getGuildConfig"]>()
//                             .mockResolvedValue({ kind: EAdminResultKind.LFG_GET_CONFIG, value: null }),
//                         setLfgChannel,
//                     },
//                 },
//             },
//             interaction,
//         );

//         expect(setLfgChannel).toHaveBeenCalledWith({ guildId: GUILD_ID, channelId: CHANNEL_ID });
//         expect(replies).toMatchSnapshot();
//     });
// });
