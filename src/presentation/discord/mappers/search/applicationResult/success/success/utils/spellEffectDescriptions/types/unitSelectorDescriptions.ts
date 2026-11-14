import type { IMovementType } from "../../../../../../../../../../domain/game/models/movement.types.ts";
import { type IUnit } from "../../../../../../../../../../domain/game/models/unit.types.ts";
import type { EUnitSelectorProperty } from "../../../../../../../../../../domain/game/models/unitSelector.types.ts";
import type { IWeaponType } from "../../../../../../../../../../domain/game/models/weaponType.types.ts";

type TUnitSelectorDescriptionValueByProperty = {
    [EUnitSelectorProperty.KIND]: IUnit["kind"];
    [EUnitSelectorProperty.ROLE]: IUnit["role"];
    [EUnitSelectorProperty.MOVEMENT_TYPE]: Pick<IMovementType, "name">;
    [EUnitSelectorProperty.WEAPON_TYPE]: Pick<IWeaponType, "name">;
    [EUnitSelectorProperty.WEAPON_RANGE]: IUnit["weaponType"]["range"];
};

export type TUnitSelectorDescriptionInput = {
    [Property in keyof TUnitSelectorDescriptionValueByProperty]: {
        readonly property: Property;
        readonly value: TUnitSelectorDescriptionValueByProperty[Property];
    };
}[keyof TUnitSelectorDescriptionValueByProperty];
