import ELfgCommandResultKind from "../../../../../../src/presentation/discord/commands/lfg/resultKinds.ts";
import { inlineCode } from "discord.js";
import { expect, test } from "vitest";
import { ELfgResultKind } from "../../../../../../src/application/lfg/types.ts";
import { DISCORD_MESSAGE_POSITIVE_COLOR } from "../../../../../../src/presentation/discord/constants.ts";
import applicationResult from "../../../../../../src/presentation/discord/mappers/lfg/mapLfgCommandResultToMessageBase/applicationResult.ts";
import { EMessageKind } from "../../../../../../src/presentation/discord/message.types.ts";

const roomPingedResult = {
    kind: ELfgResultKind.ROOM_PINGED,
    value: { room: { id: "id", code: "room", ownerId: "owner", playerIds: ["owner", "player"] } },
} as const;

test.each([
    {
        input: {
            callerId: "admin",
            isPublic: true,
            result: roomPingedResult,
        },
        expected: {
            content: "<@admin> pinged room `room`: <@owner> <@player>.",
            allowedMentions: { parse: [], users: ["owner", "player"] },
        },
    },
    {
        input: {
            callerId: "admin",
            isPublic: false,
            result: roomPingedResult,
        },
        expected: {
            kind: EMessageKind.POSITIVE,
            embeds: [
                {
                    description: `Pinged ${inlineCode(roomPingedResult.value.room.code)} players.`,
                    color: DISCORD_MESSAGE_POSITIVE_COLOR,
                },
            ],
        },
    },
] as const)("room ping visibility: public=%s", (arg) => {
    expect(
        applicationResult({
            ...arg.input,
            result: { kind: ELfgCommandResultKind.APPLICATION_RESULT, result: arg.input.result },
        }),
    ).toMatchObject(arg.expected);
});
