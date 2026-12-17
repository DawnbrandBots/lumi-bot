import type { IRoom } from "../../../../../../src/domain/lfg/models/room.types.ts";

export const ROOM: IRoom = {
    id: "room-id",
    code: "alpha",
    ownerId: "owner",
    playerIds: ["player-1", "owner", "player-2"],
};

export const GUILD_CONFIG = {
    guild: "guild-1",
    lfgChannel: "public-channel",
    lfgRolePingCooldownMinutes: 45,
    lfgRoles: [
        { role: "pingable-role", lastPingedAt: null },
        { role: "cooldown-role", lastPingedAt: new Date("2026-07-19T09:30:00.000Z") },
    ],
};
