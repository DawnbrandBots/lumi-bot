import damage from "./spellEffectDescriptions/effects/damage.ts";
import heal from "./spellEffectDescriptions/effects/heal.ts";
import movement from "./spellEffectDescriptions/effects/movement.ts";
import stat from "./spellEffectDescriptions/effects/stat.ts";
import status from "./spellEffectDescriptions/effects/status.ts";
import repeat from "./spellEffectDescriptions/effects/repeat.ts";
import warp from "./spellEffectDescriptions/effects/warp.ts";
import obstacle from "./spellEffectDescriptions/effects/obstacle.ts";
import tile from "./spellEffectDescriptions/effects/tile.ts";
import summon from "./spellEffectDescriptions/effects/summon.ts";
import type { PickDeep } from "type-fest";
import functify from "../../../../../../../../utils/functify.ts";
import type { EDirection } from "../../../../../../../../domain/game/models/direction.types.ts";
import type { IMovementType } from "../../../../../../../../domain/game/models/movement.types.ts";
import type { ESpellEffectsKind } from "../../../../../../../../domain/game/models/spell.types.ts";
import type { ISpell } from "../../../../../../../../domain/game/models/spell.types.ts";
import type { ESpellEffectTileType } from "../../../../../../../../domain/game/models/spellEffect.types.ts";
import type {
    ESpellEffectTarget,
    TRootSpellEffect as TDomainRootSpellEffect,
    TSpellEffect,
    TSpellEffectKindToEffectMap,
} from "../../../../../../../../domain/game/models/spellEffect.types.ts";
import type {
    ISpellEffectValue,
    ISpellEffectValueEffectivenessItem,
    ISpellEffectValueFixedUnit,
    ISpellEffectValuePercentUnit,
} from "../../../../../../../../domain/game/models/spellEffectValue.types.ts";
import type { EStat } from "../../../../../../../../domain/game/models/stat.types.ts";
import type { EStatChange } from "../../../../../../../../domain/game/models/statChange.types.ts";
import type { IWeaponType } from "../../../../../../../../domain/game/models/weaponType.types.ts";
import type { TUnitSelectorDescriptionInput } from "./spellEffectDescriptions/unitSelectorDescriptions.types.ts";

export const STAT_DESCRIPTION_STRINGS = {
    HP: "HP",
    ATK: "Atk",
    RECEIVED_WEAPON_DAMAGE: "Received Weapon Damage",
    RECEIVED_SPELL_DAMAGE: "Received Spell Damage",
    MOVEMENT: "Movement",
    COLOR_AFFINITY: "Color Affinity",
    COOLDOWN: "Cooldown",
} as const satisfies Record<keyof typeof EStat, string>;

export const DIRECTION_DESCRIPTION_STRINGS = {
    UP: "up",
    DOWN: "down",
} as const satisfies Record<keyof typeof EDirection, string>;

export const STAT_CHANGE_DESCRIPTION_STRINGS = {
    INCREASE: { verb: "Increases", preposition: "by" },
    DECREASE: { verb: "Decreases", preposition: "by" },
    LIMIT: { verb: "Limits", preposition: "to" },
} as const satisfies Record<keyof typeof EStatChange, { readonly verb: string; readonly preposition: string }>;

export const SPELL_EFFECT_TARGET_DESCRIPTION_STRINGS = {
    ANY: "targets",
    SELF: "user",
    DUAL: "user and targets",
} as const satisfies Record<keyof typeof ESpellEffectTarget, string>;

export const SPELL_EFFECT_TILE_TYPE_DESCRIPTION_STRINGS = {
    GROUND: "flat ground",
    WATER: "water",
    WALL: "wall",
} as const satisfies Record<keyof typeof ESpellEffectTileType, string>;

export type TSpellEffectDescriptionContext = PickDeep<ISpell, "shape.id" | "shape.name" | "shape.isAoe">;

export type TSpellEffectShapeInput = TSpellEffectDescriptionContext["shape"];

export type TSpellEffectValue = PickDeep<ISpellEffectValue, "base"> & {
    readonly effectiveness?: ReadonlyArray<
        PickDeep<ISpellEffectValueEffectivenessItem, "base"> & {
            readonly appliesTo: TUnitSelectorDescriptionInput;
        }
    > | null;
    unit: PickDeep<ISpellEffectValueFixedUnit, "kind"> | PickDeep<ISpellEffectValuePercentUnit, "kind" | "stat">;
};

export type TSpellEffectTargetInput = keyof typeof ESpellEffectTarget | null | undefined;

type TEffectWithAmountInput = {
    readonly amount: TSpellEffectValue;
};

type TEffectWithOptionalTargetInput = {
    readonly target?: TSpellEffectTargetInput;
};

export type TEffectWithShapeOverrideInput = {
    readonly shapeOverride?: TSpellEffectShapeInput | null;
};

type TSpellEffectDescriptionInputMapWithoutKind = {
    DAMAGE: PickDeep<TSpellEffectKindToEffectMap["DAMAGE"], "color.name"> &
        TEffectWithAmountInput &
        TEffectWithOptionalTargetInput;
    HEAL: TEffectWithAmountInput & TEffectWithOptionalTargetInput;
    MOVEMENT: PickDeep<TSpellEffectKindToEffectMap["MOVEMENT"], "target" | "count" | "direction">;
    STAT: PickDeep<TSpellEffectKindToEffectMap["STAT"], "stat" | "statChange" | "duration" | "onlyFor"> &
        TEffectWithAmountInput;
    REPEAT: PickDeep<TSpellEffectKindToEffectMap["REPEAT"], "interval" | "times"> & {
        readonly effect: TSpellEffectDescriptionInputMap["DAMAGE" | "HEAL"];
    };
    STATUS: {
        readonly effect: TSpellEffectDescriptionInputMap["STAT" | "REPEAT"];
        readonly target: NonNullable<TSpellEffectTargetInput>;
    };
    WARP: object;
    OBSTACLE: PickDeep<TSpellEffectKindToEffectMap["OBSTACLE"], "hp.base" | "onlyOn">;
    TILE: TEffectWithOptionalTargetInput & {
        readonly repeat: TSpellEffectDescriptionInputMap["REPEAT"];
    };
    SUMMON: PickDeep<
        TSpellEffectKindToEffectMap["SUMMON"],
        "movementType.name" | "weaponType.name" | "hp.base" | "atk.base"
    >;
};

export type TSpellEffectDescriptionInputMap = {
    [K in keyof TSpellEffectDescriptionInputMapWithoutKind]: TSpellEffectDescriptionInputMapWithoutKind[K] &
        Pick<TSpellEffectKindToEffectMap[K], "kind"> &
        TEffectWithShapeOverrideInput;
};

type TRootSpellEffectKind = Exclude<keyof TSpellEffectDescriptionInputMap, "STAT" | "REPEAT">;
export type TRootSpellEffect = TSpellEffectDescriptionInputMap[TRootSpellEffectKind];
export type TRootSpellEffectInput = TDomainRootSpellEffect | TRootSpellEffect;

export type TDescribedSpellEffect =
    TSpellEffect | TSpellEffectDescriptionInputMap[keyof TSpellEffectDescriptionInputMap];

export type TSpellEffectDescriptionsInput = TSpellEffectDescriptionContext &
    PickDeep<ISpell, "countdown" | "uses" | "cooldown"> & {
        effects:
            | {
                  kind: typeof ESpellEffectsKind.NORMAL;
                  effects: TRootSpellEffect[];
              }
            | {
                  kind: typeof ESpellEffectsKind.FORM_BASED;
                  light: TRootSpellEffect[];
                  shadow: TRootSpellEffect[];
              };
        onlyFor?: Pick<IMovementType, "name"> | Pick<IWeaponType, "name"> | null;
    };

export type TSpellEffectDescriptionsArgument = ISpell | TSpellEffectDescriptionsInput;

export type TSpellEffectDescriptionFunctions = {
    [K in TDescribedSpellEffect["kind"]]: (arg: {
        effect: Extract<TDescribedSpellEffect, { kind: K }>;
        spell: TSpellEffectDescriptionContext;
        inline: boolean;
    }) => string;
};

export const SPELL_EFFECT_DESCRIPTION_FORMATTERS: TSpellEffectDescriptionFunctions = {
    DAMAGE: damage,
    HEAL: heal,
    MOVEMENT: movement,
    STAT: stat,
    STATUS: status,
    REPEAT: repeat,
    WARP: warp,
    OBSTACLE: obstacle,
    TILE: tile,
    SUMMON: summon,
};
export const getSpellEffectDescriptionFormatter = functify(SPELL_EFFECT_DESCRIPTION_FORMATTERS);

export const REGULAR_DESCRIPTION_SEPARATOR = "\n";
export const INLINE_DESCRIPTION_SEPARATOR = ", ";

/** @returns A string describing the spell's effects. Meant to be displayed in a message on Discord. */
