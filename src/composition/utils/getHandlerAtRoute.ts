export type THandler = (...args: never[]) => unknown;
export type THandlerTree<Handler extends THandler> = Handler | IHandlerMap<Handler>;

export interface IHandlerMap<Handler extends THandler> {
    readonly [name: string]: THandlerTree<Handler>;
}

export default function getHandlerAtRoute<Handler extends THandler>(
    tree: THandlerTree<Handler>,
    route: readonly string[],
): Handler | undefined {
    let current: THandlerTree<Handler> | undefined = tree;

    for (const part of route) {
        if (typeof current !== "object" || current === null) {
            return undefined;
        }
        current = current[part];
    }

    return typeof current === "function" ? current : undefined;
}
