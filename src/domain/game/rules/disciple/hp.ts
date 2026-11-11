import type { PickDeep } from "type-fest";
import type { IDisciple } from "../../models/disciple.types.ts";

export default function hp(
    arg: { discipleData: PickDeep<IDisciple, "baseHp"> } & Parameters<IDisciple["getHp"]>[0],
): number {
    return Math.floor(arg.discipleData.baseHp * (1 + 0.1 * (arg.level - 1)));
}
