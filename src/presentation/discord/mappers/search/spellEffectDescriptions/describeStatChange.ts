import type { IStatEffect } from "../../../../../domain/game/models/spellEffect.types.ts";
import type { EStatChange } from "../../../../../domain/game/models/statChange.types.ts";
import STAT_DESCRIPTION_STRINGS from "./statDescriptionStrings.ts";

const STAT_CHANGE_DESCRIPTION_STRINGS = {
    INCREASE: { verb: "Increases", preposition: "by" },
    DECREASE: { verb: "Decreases", preposition: "by" },
    LIMIT: { verb: "Limits", preposition: "to" },
    SET: { verb: "Sets", preposition: "to" },
} as const satisfies Record<keyof typeof EStatChange, { readonly verb: string; readonly preposition: string }>;

export default function describeStatChange(arg: {
    readonly effect: Pick<IStatEffect, "stat" | "statChange">;
    readonly value: string;
}): string {
    const { verb, preposition } = STAT_CHANGE_DESCRIPTION_STRINGS[arg.effect.statChange];
    return `${verb} ${STAT_DESCRIPTION_STRINGS[arg.effect.stat]} ${preposition} ${arg.value}`;
}
