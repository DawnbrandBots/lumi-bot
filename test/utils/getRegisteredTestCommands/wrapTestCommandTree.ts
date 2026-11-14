import type { ChatInputCommandInteraction } from "discord.js";
import type { TCommandRunHandlerGetter } from "../../../src/presentation/discord/commands/types.ts";

type TTestTree<Tree> = Tree extends (...args: never[]) => unknown
    ? (dependencies: unknown, interaction: unknown) => Promise<void>
    : { readonly [Key in keyof Tree]: TTestTree<Tree[Key]> };

export default function wrapTestCommandTree<Tree extends object>(arg: {
    readonly tree: Tree;
    readonly route: readonly string[];
    readonly getHandler: TCommandRunHandlerGetter;
}): TTestTree<Tree> {
    return new Proxy(arg.tree, {
        get(target, property) {
            if (typeof property !== "string") return Reflect.get(target, property);
            const value: unknown = Reflect.get(target, property);
            const route = [...arg.route, property];
            if (typeof value === "function") {
                return async (dependencies: unknown, interaction: unknown) => {
                    if (typeof interaction !== "object" || interaction === null)
                        throw new Error("Invalid test interaction.");
                    const rawOptions =
                        "options" in interaction && typeof interaction.options === "object" ? interaction.options : {};
                    const routedInteraction = {
                        ...interaction,
                        commandName: route[0],
                        options: {
                            ...rawOptions,
                            getSubcommandGroup: () => (route.length === 3 ? route[1] : null),
                            getSubcommand: () => (route.length > 1 ? route[route.length - 1] : null),
                        },
                    } as unknown as ChatInputCommandInteraction;
                    const handler = arg.getHandler(routedInteraction);
                    if (!handler) throw new Error(`Missing handler for ${route.join("/")}.`);
                    await Reflect.apply(handler, undefined, [dependencies, routedInteraction]);
                };
            }
            if (typeof value === "object" && value !== null) {
                return wrapTestCommandTree({ tree: value, route, getHandler: arg.getHandler });
            }
            return value;
        },
    }) as unknown as TTestTree<Tree>;
}
