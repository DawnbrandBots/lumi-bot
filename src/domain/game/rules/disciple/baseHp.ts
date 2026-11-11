import type { PickDeep } from "type-fest";
import type { IDisciple } from "../../models/disciple.types.ts";

export default function baseHp(arg: PickDeep<IDisciple, "movementType.baseHp">): number {
    return arg.movementType.baseHp;
}
