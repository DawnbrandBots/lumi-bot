import { describe, expect, test } from "vitest";
import { COMMANDS } from "../../../../src/composition/presentation/commands.ts";
import getHandlerAtRoute from "../../../../src/composition/utils/getHandlerAtRoute.ts";

const handlers = {
    search: () => "search",
    rooms: {
        find: () => "find",
        admin: { move: () => "move" },
    },
};

export const cases = [
    { name: "root handler", input: ["search"], expected: handlers.search },
    { name: "direct child handler", input: ["rooms", "find"], expected: handlers.rooms.find },
    { name: "nested handler", input: ["rooms", "admin", "move"], expected: handlers.rooms.admin.move },
    { name: "unknown route", input: ["rooms", "unknown"], expected: undefined },
    { name: "route ends at a branch", input: ["rooms"], expected: undefined },
    { name: "route extends past a handler", input: ["search", "extra"], expected: undefined },
    { name: "empty route with a handler tree", input: [], expected: undefined },
] as const;

test.each(cases)("$name", ({ input, expected }) => {
    expect(getHandlerAtRoute({ tree: handlers, route: input })).toBe(expected);
});

describe("registered command routing", () => {
    test.each([
        [["search"], COMMANDS.search],
        [["help"], COMMANDS.help],
        [["links"], COMMANDS.links],
        [["lfg", "ping-room"], COMMANDS["lfg"]["ping-room"]],
        [["lfg", "create"], COMMANDS["lfg"]["create"]],
        [["lfg", "change-code"], COMMANDS["lfg"]["change-code"]],
        [["lfg", "join"], COMMANDS["lfg"]["join"]],
        [["lfg", "transfer"], COMMANDS["lfg"]["transfer"]],
        [["lfg", "kick"], COMMANDS["lfg"]["kick"]],
        [["lfg", "leave"], COMMANDS["lfg"]["leave"]],
        [["lfg", "disband"], COMMANDS["lfg"]["disband"]],
        [["lfg", "status"], COMMANDS["lfg"]["status"]],
        [["lfg", "help"], COMMANDS["lfg"]["help"]],
        [["lfg", "ping"], COMMANDS["lfg"]["ping"]],
        [["lfg-manage", "ping-room"], COMMANDS["lfg-manage"]["ping-room"]],
        [["lfg-manage", "create"], COMMANDS["lfg-manage"]["create"]],
        [["lfg-manage", "move"], COMMANDS["lfg-manage"]["move"]],
        [["lfg-manage", "swap"], COMMANDS["lfg-manage"]["swap"]],
        [["lfg-manage", "change-code"], COMMANDS["lfg-manage"]["change-code"]],
        [["lfg-manage", "kick"], COMMANDS["lfg-manage"]["kick"]],
        [["lfg-manage", "transfer"], COMMANDS["lfg-manage"]["transfer"]],
        [["lfg-manage", "disband"], COMMANDS["lfg-manage"]["disband"]],
        [["admin", "lfg", "channel"], COMMANDS.admin.lfg["channel"]],
        [["admin", "lfg", "role"], COMMANDS.admin.lfg["role"]],
        [["admin", "lfg", "role-ping-cooldown"], COMMANDS.admin.lfg["role-ping-cooldown"]],
        [["admin", "lfg", "show"], COMMANDS.admin.lfg["show"]],
        [["unknown"], undefined],
        [["lfg", "unknown"], undefined],
        [["lfg"], undefined],
        [["lfg-manage", "unknown"], undefined],
        [["admin", "channel"], undefined],
        [["admin", "unknown", "channel"], undefined],
        [["admin", "lfg", "unknown"], undefined],
    ] as const)("%j resolves to its registered handler", (route, expected) => {
        expect(getHandlerAtRoute({ tree: COMMANDS, route })).toBe(expected);
    });
});
