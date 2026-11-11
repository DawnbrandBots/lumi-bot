import type { FuseSortFunctionArg } from "fuse.js";

/** Alias match type provided by Fuse to custom sort functions. */
export type TAliasMatch = NonNullable<FuseSortFunctionArg["matches"]>[number];

/** Returns the alias with the best score in a Fuse sorting result. */
export default function getBestAlias(result: FuseSortFunctionArg): TAliasMatch | null {
    return (
        result.matches?.reduce<TAliasMatch | null>(
            (bestAlias, alias) => (bestAlias && bestAlias.score <= alias.score ? bestAlias : alias),
            null,
        ) ?? null
    );
}
