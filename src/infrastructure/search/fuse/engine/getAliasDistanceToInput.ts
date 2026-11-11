import { distance } from "fastest-levenshtein";
import removeDiacritics from "../../../../utils/removeDiacritics.ts";
import type { TAliasMatch } from "./getBestAlias.ts";

export default function getAliasDistanceToInput(arg: { alias: TAliasMatch | null; input: string }): number {
    return arg.alias
        ? distance(removeDiacritics(arg.alias.value), removeDiacritics(arg.input))
        : Number.POSITIVE_INFINITY;
}
