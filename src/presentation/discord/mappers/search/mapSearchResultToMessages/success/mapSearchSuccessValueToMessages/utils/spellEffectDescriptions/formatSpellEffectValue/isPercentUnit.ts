import type { PickDeep } from "type-fest";
import type {
    ISpellEffectValuePercentUnit,
    ISpellEffectValueUnit,
} from "../../../../../../../../../../domain/game/models/spellEffectValue.types.ts";
import { ESpellEffectValueUnitKind } from "../../../../../../../../../../domain/game/models/spellEffectValue.types.ts";
import type { TSpellEffectValue } from "../../spellEffectDescriptions.ts";

export default function isPercentUnit(
    unit: ISpellEffectValueUnit | TSpellEffectValue["unit"],
): unit is PickDeep<ISpellEffectValuePercentUnit, "kind" | "stat"> {
    return unit.kind === ESpellEffectValueUnitKind.PERCENT;
}
