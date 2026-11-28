import type { EStat } from "../../../../../domain/game/models/stat.types.ts";

const STAT_DESCRIPTION_STRINGS = {
    HP: "HP",
    ATK: "Atk",
    RECEIVED_WEAPON_DAMAGE: "Received Weapon Damage",
    RECEIVED_SPELL_DAMAGE: "Received Spell Damage",
    MOVEMENT: "Movement",
    COLOR_AFFINITY: "Color Affinity",
    COOLDOWN: "Cooldown",
} as const satisfies Record<keyof typeof EStat, string>;

export default STAT_DESCRIPTION_STRINGS;
