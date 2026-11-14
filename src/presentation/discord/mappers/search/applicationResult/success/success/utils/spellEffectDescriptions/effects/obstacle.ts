import type { TSpellEffectDescriptionFunctions } from "../../spellEffectDescriptions.ts";
import describeTargetTiles from "../utils/describeTargetTiles.ts";
import describeTileCondition from "./obstacle/describeTileCondition.ts";
import effectShape from "../utils/effectShape.ts";

export default function obstacle(arg: Parameters<TSpellEffectDescriptionFunctions["OBSTACLE"]>[0]) {
    const effect = arg.effect;
    const spell = arg.spell;
    const inline = arg.inline;
    const shape = effectShape({ effect, spell });
    const obstaclesStr = shape.isAoe ? "obstacles" : "an obstacle";
    const placementStr = !shape.isAoe
        ? ` on a ${shape.name}`
        : effect.onlyOn || effect.shapeOverride || inline
          ? ` on ${describeTargetTiles({ effect, spell, inline })}`
          : "";
    const tileConditionStr = !shape.isAoe ? describeTileCondition(effect) : "";

    return `Summons ${obstaclesStr} with ${effect.hp.base} HP${placementStr}${tileConditionStr}`;
}
