import { allCommandRegistrationData } from "../../presentation/discord/commandRegistrationData.ts";
import type { THandler } from "../utils/getHandlerAtRoute.ts";
import type { ECommand, TCommandDefinition } from "./commandDefinitions.ts";
import buildRegisteredCommandTree from "./compileCommandTree/buildRegisteredCommandTree.ts";
import compileCommandDefinition from "./compileCommandTree/compileCommandDefinition.ts";
import type { TCompiledCommandTree, TValidatedCommandDefinition } from "./compileCommandTree/types.ts";

export default function compileCommandTree<const Definitions extends Readonly<Record<ECommand, TCommandDefinition>>>(
    definitions: Definitions & { readonly [Command in ECommand]: TValidatedCommandDefinition<Definitions[Command]> },
): TCompiledCommandTree {
    const handlers = new Map<string, THandler>();

    for (const definition of Object.values<TCommandDefinition>(definitions)) {
        const route = definition.route.join(" ");
        if (handlers.has(route)) {
            throw new Error(`Duplicate command config for /${route}.`);
        }
        handlers.set(route, compileCommandDefinition(definition));
    }

    const getHandler = (route: string) => {
        const handler = handlers.get(route);
        handlers.delete(route);
        return handler;
    };
    const tree = Object.fromEntries(
        allCommandRegistrationData.map((node) => [
            node.name,
            buildRegisteredCommandTree({ node, parentRoute: [], getHandler }),
        ]),
    );
    const unregistered = handlers.keys().next().value;
    if (unregistered !== undefined) {
        throw new Error(`Command config for unregistered route /${unregistered}.`);
    }

    // Registration defines the tree's shape, and each config was checked against its route.
    return tree as TCompiledCommandTree;
}
