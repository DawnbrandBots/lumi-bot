import type { PickDeep } from "type-fest";
import type { IDisciple } from "../../models/disciple.types.ts";

export default function baseAtk(arg: PickDeep<IDisciple, "movementType.baseAtkByRange" | "weaponType.range">): number {
    return arg.movementType.baseAtkByRange[arg.weaponType.range];
}
