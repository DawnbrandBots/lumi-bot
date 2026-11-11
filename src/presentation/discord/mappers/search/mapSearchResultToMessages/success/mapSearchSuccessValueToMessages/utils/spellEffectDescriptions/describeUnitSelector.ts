import { EUnitSelectorProperty } from "../../../../../../../../../domain/game/models/unitSelector.types.ts";
import type { TUnitSelectorDescriptionInput } from "./unitSelectorDescriptions.types.ts";

const unitKindStrs = {
    DISCIPLE: "disciples",
    MINION: "minions",
} as const;

const unitRoleStrs = {
    LIGHT: "Light units",
    SHADOW: "Shadow units",
} as const;

export default function describeUnitSelector(selector: TUnitSelectorDescriptionInput): string {
    switch (selector.property) {
        case EUnitSelectorProperty.KIND:
            return unitKindStrs[selector.value];
        case EUnitSelectorProperty.ROLE:
            return unitRoleStrs[selector.value];
        case EUnitSelectorProperty.MOVEMENT_TYPE:
        case EUnitSelectorProperty.WEAPON_TYPE:
            return `${selector.value.name} units`;
        case EUnitSelectorProperty.WEAPON_RANGE:
            return `units with a range of ${selector.value}`;
    }
}
