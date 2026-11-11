import type { APIEmbed } from "discord.js";
import { ESpellEffectsKind, type ISpell } from "../../../../domain/game/models/spell.types.ts";
import formatDiscipleSpellUnlock from "./spell/formatDiscipleSpellUnlock.ts";
import formatSpellDraggingMode from "./spell/formatSpellDraggingMode.ts";
import formatSpellValues from "./spell/formatSpellValues.ts";
import { describeSpellEffects } from "./spellEffectDescriptions.ts";
import spellEffectsValues from "./spellEffectValues/spellEffectsValues.ts";

export default function mapSpellToMessage(spell: ISpell) {
    const propertiesStr = [
        `${spell.uses ? (spell.uses === 1 ? "Single use" : `${spell.uses} uses`) : "Infinite uses"}`,
        `${spell.cooldown}s cooldown`,
        `targets ${spell.shape.name}`,
        spell.onlyFor ? `only for ${spell.onlyFor.name} units` : undefined,
        formatSpellDraggingMode(spell.draggingMode),
    ]
        .filter(Boolean)
        .join(", ");

    const description = [formatDiscipleSpellUnlock(spell), propertiesStr].filter(Boolean).join("\n");

    const values = spellEffectsValues(spell);
    const valuesFields =
        (values.kind === ESpellEffectsKind.FORM_BASED
            ? values.light.some((valuesSubArray) => valuesSubArray.length) ||
              values.shadow.some((valuesSubArray) => valuesSubArray.length)
            : values.effects.some((valuesSubArray) => valuesSubArray.length)) && formatSpellValues({ spell, values });
    const effectsStr = describeSpellEffects(spell);

    const fields: APIEmbed["fields"] = [
        {
            name: "Effects",
            value: effectsStr,
        },
        ...(valuesFields ? valuesFields : []),
    ];

    return {
        reply: {
            embed: {
                title: spell.name,
                description,
                fields,
            },
        },
    };
}
