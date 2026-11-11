import type { PickDeep } from "type-fest";
import type { IDisciple } from "../../models/disciple.types.ts";

export default function atk(
    arg: { discipleData: PickDeep<IDisciple, "baseAtk"> } & Parameters<IDisciple["getAtk"]>[0],
): number {
    return Math.floor(arg.discipleData.baseAtk * (1 + 0.1 * (arg.level - 1)));
}
