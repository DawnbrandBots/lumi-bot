import { defineEntity, p } from "@mikro-orm/sqlite";
import {
    ESpellEffectKind,
    ESpellEffectTarget,
    type ICancelEffect,
} from "../../../../../domain/game/models/spellEffect.types.ts";
import { SpellEffect } from "./spellEffect.ts";

export const CancelEffectSchema = defineEntity({
    name: "CancelEffect",
    embeddable: true,
    extends: SpellEffect,
    discriminatorValue: ESpellEffectKind.CANCEL,
    properties: {
        kind: p.enum([ESpellEffectKind.CANCEL]),
        status: p.json<ICancelEffect["status"]>(),
        target: p.enum(() => ESpellEffectTarget),
    },
});

export class CancelEffect extends CancelEffectSchema.class implements ICancelEffect {}
CancelEffectSchema.setClass(CancelEffect);
