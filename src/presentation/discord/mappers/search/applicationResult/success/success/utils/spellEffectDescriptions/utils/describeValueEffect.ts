import type { PickDeep } from "type-fest";
import type { ISpellEffect } from "../../../../../../../../../../domain/game/models/spellEffect.types.ts";
import type { ISpellEffectValue } from "../../../../../../../../../../domain/game/models/spellEffectValue.types.ts";
import type {
    TSpellEffectDescriptionContext,
    TSpellEffectTargetInput,
    TSpellEffectValue,
} from "../../spellEffectDescriptions.ts";
import formatEffectiveness from "../formatEffectiveness.ts";
import formatSpellEffectValue from "../formatSpellEffectValue.ts";
import describeTarget from "./describeTarget.ts";

export default function describeValueEffect(arg: {
    effect: PickDeep<ISpellEffect, "kind"> & {
        amount: ISpellEffectValue | TSpellEffectValue;
        target?: TSpellEffectTargetInput;
    };
    spell: TSpellEffectDescriptionContext;
    verb: string;
    object: string;
    effectivenessPreposition: "against" | "for";
    inline: boolean;
}): string {
    const target = describeTarget(arg);
    const targetStr = target ? ` to ${target}` : "";
    const amountStr = formatSpellEffectValue({ amount: arg.effect.amount });
    const effectivenessStr = formatEffectiveness({
        amount: arg.effect.amount,
        preposition: arg.effectivenessPreposition,
    });

    return `${arg.verb} ${amountStr} ${arg.object}${targetStr}${effectivenessStr && ` (${effectivenessStr})`}`;
}
