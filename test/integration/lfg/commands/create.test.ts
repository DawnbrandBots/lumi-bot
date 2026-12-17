import { MessageFlags } from "discord.js";
import { describe, expect, test, vi } from "vitest";
import type { TLfgUseCases } from "../../../../src/application/lfg/useCases.types.ts";
import { ELfgResultKind } from "../../../../src/application/lfg/types.ts";
import { COMMAND_HANDLERS } from "../../../../src/composition/presentation/commands/handlers.ts";
import withPartialCommandDependencies from "../../commands/withPartialCommandDependencies.ts";
import { ECommandKind } from "../../../../src/composition/presentation/commands/kinds.ts";
import type { TLfgPresentationResult } from "../../../../src/presentation/discord/commands/types/lfg.types.ts";
import {
    USER_ID,
    ROOM_CODE,
    ROOM_ID,
    PUBLIC_CHANNEL_ID,
    OTHER_CHANNEL_ID,
    getInteractionFixture,
    getGuildConfigFixture,
} from "./fixtures.ts";

const runCommand = withPartialCommandDependencies(COMMAND_HANDLERS[ECommandKind.LFG_CREATE]);

const POSITIVE_RESULT = {
    kind: ELfgResultKind.ROOM_CREATED,
    value: {
        userId: USER_ID,
        room: { id: ROOM_ID, code: ROOM_CODE, ownerId: USER_ID, playerIds: [USER_ID] },
    },
} satisfies TLfgPresentationResult;

describe("/lfg create", () => {
    test("replies ephemerally when no channel is configured", async () => {
        const useCases = getGuildConfigFixture(null);
        const { channelFetch, interaction, reply } = getInteractionFixture({ channelId: OTHER_CHANNEL_ID });

        const createRoom = vi.fn<TLfgUseCases["createRoom"]>().mockResolvedValue(POSITIVE_RESULT);
        await runCommand({ useCases: { ...useCases, lfg: { createRoom } } }, interaction);

        expect(reply).toHaveBeenCalledWith(expect.objectContaining({ flags: [MessageFlags.Ephemeral] }));
        expect(channelFetch).not.toHaveBeenCalled();
    });

    test("replies ephemerally and sends a public copy outside configured channel", async () => {
        const useCases = getGuildConfigFixture(PUBLIC_CHANNEL_ID);
        const send = vi.fn().mockResolvedValue({});
        const { channelFetch, interaction, reply } = getInteractionFixture({ channelId: OTHER_CHANNEL_ID, send });

        const createRoom = vi.fn<TLfgUseCases["createRoom"]>().mockResolvedValue(POSITIVE_RESULT);
        await runCommand({ useCases: { ...useCases, lfg: { createRoom } } }, interaction);

        // TODO: we could just test the whole reply shape
        expect(reply).toHaveBeenCalledWith(expect.objectContaining({ flags: [MessageFlags.Ephemeral] }));
        expect(channelFetch).toHaveBeenCalledWith(PUBLIC_CHANNEL_ID);
        expect(reply).toHaveBeenCalledBefore(send);
        const publicMessage = send.mock.calls[0]?.[0] as { readonly flags?: unknown } | undefined;
        expect(publicMessage?.flags).toEqual([MessageFlags.IsComponentsV2]);
    });

    test("replies publicly in the configured channel", async () => {
        const useCases = getGuildConfigFixture(PUBLIC_CHANNEL_ID);
        const { channelFetch, interaction, reply } = getInteractionFixture({ channelId: PUBLIC_CHANNEL_ID });

        const createRoom = vi.fn<TLfgUseCases["createRoom"]>().mockResolvedValue(POSITIVE_RESULT);
        await runCommand({ useCases: { ...useCases, lfg: { createRoom } } }, interaction);

        // TODO: we could just test the whole reply shape
        const publicReply = reply.mock.calls[0]?.[0] as { readonly flags?: unknown } | undefined;
        expect(publicReply?.flags).toEqual([MessageFlags.IsComponentsV2]);
        expect(channelFetch).not.toHaveBeenCalled();
    });

    test("replies publicly when requested", async () => {
        const useCases = getGuildConfigFixture(null);
        const { interaction, reply } = getInteractionFixture({
            channelId: OTHER_CHANNEL_ID,
            showResponse: true,
        });

        const createRoom = vi.fn<TLfgUseCases["createRoom"]>().mockResolvedValue(POSITIVE_RESULT);
        await runCommand({ useCases: { ...useCases, lfg: { createRoom } } }, interaction);

        expect(reply).toHaveBeenCalledWith(expect.not.objectContaining({ flags: [MessageFlags.Ephemeral] }));
    });

    test("replies ephemerally to a non-positive result in the configured channel", async () => {
        const useCases = getGuildConfigFixture(PUBLIC_CHANNEL_ID);
        const { interaction, reply } = getInteractionFixture({ channelId: PUBLIC_CHANNEL_ID });

        const createRoom = vi
            .fn<TLfgUseCases["createRoom"]>()
            .mockResolvedValue({ kind: ELfgResultKind.INVALID_ROOM_CODE });
        await runCommand({ useCases: { ...useCases, lfg: { createRoom } } }, interaction);

        expect(reply).toHaveBeenCalledWith(expect.objectContaining({ flags: [MessageFlags.Ephemeral] }));
    });

    test("does not mirror error responses", async () => {
        const useCases = getGuildConfigFixture(PUBLIC_CHANNEL_ID);
        const { channelFetch, interaction, reply } = getInteractionFixture({ channelId: OTHER_CHANNEL_ID });

        const createRoom = vi
            .fn<TLfgUseCases["createRoom"]>()
            .mockResolvedValue({ kind: ELfgResultKind.INVALID_ROOM_CODE });
        await runCommand({ useCases: { ...useCases, lfg: { createRoom } } }, interaction);

        expect(reply).toHaveBeenCalledWith(expect.objectContaining({ flags: [MessageFlags.Ephemeral] }));
        expect(channelFetch).not.toHaveBeenCalled();
    });

    test("does not mirror negative responses", async () => {
        const useCases = getGuildConfigFixture(PUBLIC_CHANNEL_ID);
        const { channelFetch, interaction, reply } = getInteractionFixture({ channelId: OTHER_CHANNEL_ID });

        const createRoom = vi
            .fn<TLfgUseCases["createRoom"]>()
            .mockResolvedValue({ kind: ELfgResultKind.INVALID_ROOM_CODE });
        await runCommand({ useCases: { ...useCases, lfg: { createRoom } } }, interaction);

        expect(reply).toHaveBeenCalledWith(expect.objectContaining({ flags: [MessageFlags.Ephemeral] }));
        expect(channelFetch).not.toHaveBeenCalled();
    });
});
