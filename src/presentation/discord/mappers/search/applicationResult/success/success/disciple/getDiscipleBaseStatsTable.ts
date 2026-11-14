import {
    DISCIPLE_MAXIXUM_LEVEL,
    DISCIPLE_MINIMUM_RELEVANT_LEVEL,
} from "../../../../../../../../domain/game/constants.ts";
import type { IDisciple } from "../../../../../../../../domain/game/models/disciple.types.ts";
import range from "../../../../../../../../utils/range.ts";

export default function getDiscipleBaseStatsTable(
    disciple: Pick<IDisciple, "getHp" | "getAtk">,
): (string | number)[][] {
    const relevantLevels = Array.from(
        range({ start: DISCIPLE_MINIMUM_RELEVANT_LEVEL, end: DISCIPLE_MAXIXUM_LEVEL + 1 }),
    );
    return [
        ["Level", 1, ...relevantLevels],
        ["HP", disciple.getHp({ level: 1 }), ...relevantLevels.map((level) => disciple.getHp({ level }))],
        ["Atk", disciple.getAtk({ level: 1 }), ...relevantLevels.map((level) => disciple.getAtk({ level }))],
    ];
}
