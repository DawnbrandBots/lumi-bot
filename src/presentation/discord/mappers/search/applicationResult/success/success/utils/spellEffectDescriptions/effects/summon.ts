import type { TSpellEffectDescriptionFunctions } from "../../spellEffectDescriptions.ts";

export default function summon(arg: Parameters<TSpellEffectDescriptionFunctions["SUMMON"]>[0]) {
    const effect = arg.effect;
    const minion = `${effect.weaponType.name} ${effect.movementType.name} minion`;

    return `Summons ${minion} with ${effect.hp.base} HP and ${effect.atk.base} Atk`;
}
