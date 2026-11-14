import {
    getSpellEffectDescriptionFormatter,
    type TDescribedSpellEffect,
    type TSpellEffectDescriptionContext,
} from "../../spellEffectDescriptions.ts";

export default function describeSpellEffect<K extends TDescribedSpellEffect["kind"]>(arg: {
    effect: Extract<TDescribedSpellEffect, { kind: K }>;
    spell: TSpellEffectDescriptionContext;
    inline?: boolean;
}): string {
    return getSpellEffectDescriptionFormatter(arg.effect.kind)({
        effect: arg.effect,
        spell: arg.spell,
        inline: arg.inline ?? false,
    });
}
