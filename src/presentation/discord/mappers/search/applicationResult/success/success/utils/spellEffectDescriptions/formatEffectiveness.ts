import type { ISpellEffectValue } from "../../../../../../../../../domain/game/models/spellEffectValue.types.ts";
import type { TSpellEffectValue } from "../spellEffectDescriptions.ts";
import describeUnitSelector from "./describeUnitSelector.ts";

export default function formatEffectiveness(arg: {
    amount: ISpellEffectValue | TSpellEffectValue;
    preposition: "against" | "for";
}): string {
    if (!arg.amount.effectiveness?.length) {
        return "";
    }

    return `${arg.amount.effectiveness
        .map((item) => `${item.base} ${arg.preposition} ${describeUnitSelector(item.appliesTo)}`)
        .join(", ")}`;
}
