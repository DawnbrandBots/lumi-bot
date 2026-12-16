import { describe, expect, test } from "vitest";
import { COMMAND_KIND_BY_ROUTE } from "../../../../../src/composition/presentation/commands/routes.ts";
import getValueAtRoute from "../../../../../src/composition/utils/getValueAtRoute.ts";
import { ECommandKind } from "../../../../../src/composition/presentation/commands/kinds.ts";

describe("registered command routing", () => {
    test.each([
        [["search"], ECommandKind.SEARCH],
        [["help"], ECommandKind.HELP],
        [["links"], ECommandKind.LINKS],
        [["lfg", "ping-room"], ECommandKind.LFG_PING_ROOM],
        [["lfg", "create"], ECommandKind.LFG_CREATE],
        [["lfg", "change-code"], ECommandKind.LFG_CHANGE_CODE],
        [["lfg", "join"], ECommandKind.LFG_JOIN],
        [["lfg", "transfer"], ECommandKind.LFG_TRANSFER],
        [["lfg", "kick"], ECommandKind.LFG_KICK],
        [["lfg", "leave"], ECommandKind.LFG_LEAVE],
        [["lfg", "disband"], ECommandKind.LFG_DISBAND],
        [["lfg", "status"], ECommandKind.LFG_STATUS],
        [["lfg", "help"], ECommandKind.LFG_HELP],
        [["lfg", "ping"], ECommandKind.LFG_PING],
        [["lfg-manage", "ping-room"], ECommandKind.LFG_MANAGE_PING_ROOM],
        [["lfg-manage", "create"], ECommandKind.LFG_MANAGE_CREATE],
        [["lfg-manage", "move"], ECommandKind.LFG_MANAGE_MOVE],
        [["lfg-manage", "swap"], ECommandKind.LFG_MANAGE_SWAP],
        [["lfg-manage", "change-code"], ECommandKind.LFG_MANAGE_CHANGE_CODE],
        [["lfg-manage", "kick"], ECommandKind.LFG_MANAGE_KICK],
        [["lfg-manage", "transfer"], ECommandKind.LFG_MANAGE_TRANSFER],
        [["lfg-manage", "disband"], ECommandKind.LFG_MANAGE_DISBAND],
        [["admin", "lfg", "channel"], ECommandKind.ADMIN_CHANNEL],
        [["admin", "lfg", "role"], ECommandKind.ADMIN_ROLE],
        [["admin", "lfg", "role-ping-cooldown"], ECommandKind.ADMIN_ROLE_PING_COOLDOWN],
        [["admin", "lfg", "show"], ECommandKind.ADMIN_SHOW],
        [["unknown"], null],
        [["lfg", "unknown"], null],
        [["lfg"], null],
        [["lfg-manage", "unknown"], null],
        [["admin", "channel"], null],
        [["admin", "unknown", "channel"], null],
        [["admin", "lfg", "unknown"], null],
    ] as const)("%j resolves to its registered command kind", (route, expected) => {
        expect(getValueAtRoute({ tree: COMMAND_KIND_BY_ROUTE, route })).toBe(expected);
    });
});
