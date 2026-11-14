import type { TEffectWithShapeOverrideInput } from "../../spellEffectDescriptions.ts";

export default function shouldDescribeShape(arg: { effect: TEffectWithShapeOverrideInput; inline: boolean }): boolean {
    return arg.inline || !!arg.effect.shapeOverride;
}
