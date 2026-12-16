type TLeaf = string | ((...args: never[]) => unknown);
type TRouteTree<Value extends TLeaf> = Value | IRouteMap<Value>;

interface IRouteMap<Value extends TLeaf> {
    readonly [name: string]: TRouteTree<Value> | undefined;
}

export default function getValueAtRoute<Value extends TLeaf>(arg: {
    readonly tree: TRouteTree<Value>;
    readonly route: readonly string[];
}): Value | null {
    let current: TRouteTree<Value> | undefined = arg.tree;

    for (const part of arg.route) {
        if (typeof current !== "object" || !Object.hasOwn(current, part)) {
            return null;
        }
        current = current[part];
    }

    return typeof current === "object" ? null : (current ?? null);
}
