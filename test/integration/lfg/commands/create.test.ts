import { describe, expect, test, vi } from "vitest";
import type { TLfgUseCases } from "../../../../src/application/lfg/useCases.types.ts";
import { ELfgResultKind } from "../../../../src/application/lfg/types.ts";
import { COMMANDS } from "../../../../src/composition/presentation/commands.ts";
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
        const { channelFetch, interaction } = getInteractionFixture({ channelId: OTHER_CHANNEL_ID });

        const createRoom = vi.fn<TLfgUseCases["createRoom"]>().mockResolvedValue(POSITIVE_RESULT);
        const replies = await COMMANDS.lfg.create({ useCases: { ...useCases, lfg: { createRoom } } }, interaction);

        expect(replies).toMatchSnapshot();
        expect(channelFetch).not.toHaveBeenCalled();
    });

    test("replies ephemerally and sends a public copy outside configured channel", async () => {
        const useCases = getGuildConfigFixture(PUBLIC_CHANNEL_ID);
        const delivery = Promise.withResolvers<object>();
        const send = vi.fn().mockReturnValue(delivery.promise);
        const { channelFetch, interaction } = getInteractionFixture({ channelId: OTHER_CHANNEL_ID, send });

        const createRoom = vi.fn<TLfgUseCases["createRoom"]>().mockResolvedValue(POSITIVE_RESULT);
        const replies = await COMMANDS.lfg.create({ useCases: { ...useCases, lfg: { createRoom } } }, interaction);

        expect(replies).toMatchSnapshot();
        expect(channelFetch).toHaveBeenCalledWith(PUBLIC_CHANNEL_ID);
        expect(send.mock.calls).toMatchSnapshot("announcements");
        delivery.resolve({});
    });

    test("replies publicly in the configured channel", async () => {
        const useCases = getGuildConfigFixture(PUBLIC_CHANNEL_ID);
        const { channelFetch, interaction } = getInteractionFixture({ channelId: PUBLIC_CHANNEL_ID });

        const createRoom = vi.fn<TLfgUseCases["createRoom"]>().mockResolvedValue(POSITIVE_RESULT);
        const replies = await COMMANDS.lfg.create({ useCases: { ...useCases, lfg: { createRoom } } }, interaction);

        expect(replies).toMatchSnapshot();
        expect(channelFetch).not.toHaveBeenCalled();
    });

    test("replies publicly when requested", async () => {
        const useCases = getGuildConfigFixture(null);
        const { interaction } = getInteractionFixture({
            channelId: OTHER_CHANNEL_ID,
            showResponse: true,
        });

        const createRoom = vi.fn<TLfgUseCases["createRoom"]>().mockResolvedValue(POSITIVE_RESULT);
        const replies = await COMMANDS.lfg.create({ useCases: { ...useCases, lfg: { createRoom } } }, interaction);

        expect(replies).toMatchSnapshot();
    });

    test("replies ephemerally to a non-positive result in the configured channel", async () => {
        const useCases = getGuildConfigFixture(PUBLIC_CHANNEL_ID);
        const { interaction } = getInteractionFixture({ channelId: PUBLIC_CHANNEL_ID });

        const createRoom = vi
            .fn<TLfgUseCases["createRoom"]>()
            .mockResolvedValue({ kind: ELfgResultKind.INVALID_ROOM_CODE });
        const replies = await COMMANDS.lfg.create({ useCases: { ...useCases, lfg: { createRoom } } }, interaction);

        expect(replies).toMatchSnapshot();
    });

    test("does not mirror error responses", async () => {
        const useCases = getGuildConfigFixture(PUBLIC_CHANNEL_ID);
        const { channelFetch, interaction } = getInteractionFixture({ channelId: OTHER_CHANNEL_ID });

        const createRoom = vi
            .fn<TLfgUseCases["createRoom"]>()
            .mockResolvedValue({ kind: ELfgResultKind.INVALID_ROOM_CODE });
        const replies = await COMMANDS.lfg.create({ useCases: { ...useCases, lfg: { createRoom } } }, interaction);

        expect(replies).toMatchSnapshot();
        expect(channelFetch).not.toHaveBeenCalled();
    });

    test("does not mirror negative responses", async () => {
        const useCases = getGuildConfigFixture(PUBLIC_CHANNEL_ID);
        const { channelFetch, interaction } = getInteractionFixture({ channelId: OTHER_CHANNEL_ID });

        const createRoom = vi
            .fn<TLfgUseCases["createRoom"]>()
            .mockResolvedValue({ kind: ELfgResultKind.INVALID_ROOM_CODE });
        const replies = await COMMANDS.lfg.create({ useCases: { ...useCases, lfg: { createRoom } } }, interaction);

        expect(replies).toMatchSnapshot();
        expect(channelFetch).not.toHaveBeenCalled();
    });
});
