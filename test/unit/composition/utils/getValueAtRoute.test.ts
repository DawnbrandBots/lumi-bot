import { expect, test } from "vitest";
import getValueAtRoute from "../../../../src/composition/utils/getValueAtRoute.ts";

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
    { name: "unknown route", input: ["rooms", "unknown"], expected: null },
    { name: "route ends at a branch", input: ["rooms"], expected: null },
    { name: "route extends past a handler", input: ["search", "extra"], expected: null },
    { name: "empty route with a handler tree", input: [], expected: null },
] as const;

test.each(cases)("$name", ({ input, expected }) => {
    expect(getValueAtRoute({ tree: handlers, route: input })).toBe(expected);
});
