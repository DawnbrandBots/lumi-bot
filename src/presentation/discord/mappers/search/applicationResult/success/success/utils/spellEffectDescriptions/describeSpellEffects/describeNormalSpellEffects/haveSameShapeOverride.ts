import type { TEffectWithShapeOverrideInput } from "../../../spellEffectDescriptions.ts";

export default function haveSameShapeOverride(arg: {
    a: TEffectWithShapeOverrideInput;
    b: TEffectWithShapeOverrideInput;
}): boolean {
    return arg.a.shapeOverride?.id == arg.b.shapeOverride?.id;
}
