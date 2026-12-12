import { ELfgResultKind, type TLfgUseCaseBase } from "../types.ts";

export const pingCurrentRoom: TLfgUseCaseBase<
    "pingCurrentRoom",
    "repositories.lfg.findRoomByUser" | "repositories.admin.getGuildConfig"
> = async function (dependencies, { guildId, user }) {
    const config = await dependencies.repositories.admin.getGuildConfig({ guildId });
    if (!config?.lfgChannel) {
        return { kind: ELfgResultKind.LFG_CHANNEL_NOT_SET };
    }

    const room = await dependencies.repositories.lfg.findRoomByUser({ guildId, userId: user.id });
    if (!room) {
        return { kind: ELfgResultKind.NOT_IN_A_ROOM };
    }
    return { kind: ELfgResultKind.ROOM_PINGED, value: { room } };
};
