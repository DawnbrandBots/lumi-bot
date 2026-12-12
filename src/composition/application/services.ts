import { changeRoomCodeInRoom } from "../../application/lfg/services/changeRoomCodeInRoom.ts";
import { getOwnedRoom } from "../../application/lfg/services/getOwnedRoom.ts";
import { kickFromRoom } from "../../application/lfg/services/kickFromRoom.ts";
import { movePlayerToExistingRoom } from "../../application/lfg/services/movePlayerToExistingRoom.ts";
import { removePlayerFromRoom } from "../../application/lfg/services/removePlayerFromRoom.ts";
import { transferRoom } from "../../application/lfg/services/transferRoom.ts";
import type { TApplicationServicesByName } from "../../application/services.types.ts";
import type { TApplicationRepositories } from "../../application/repositories.types.ts";
import { buildDependentFunctionsRecord } from "../utils/buildDependentFunctionsRecord.ts";

const SERVICES = {
    lfg: {
        changeRoomCodeInRoom,
        getOwnedRoom,
        kickFromRoom,
        movePlayerToExistingRoom,
        removePlayerFromRoom,
        transferRoom,
    },
} as const;

export type TApplicationServices = {
    readonly lfg: TApplicationServicesByName;
};

export function composeServices({
    repositories,
}: {
    readonly repositories: TApplicationRepositories;
}): TApplicationServices {
    const dependencies = {
        repositories,
        get services() {
            return lfgServices;
        },
    };
    const lfgServices: TApplicationServicesByName = buildDependentFunctionsRecord(dependencies, SERVICES.lfg);
    return { lfg: lfgServices };
}
