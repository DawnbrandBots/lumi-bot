import { ApplicationCommandOptionType, type APIApplicationCommandOption } from "discord.js";
import type { THandler, THandlerTree } from "../../utils/getHandlerAtRoute.ts";

export default function buildRegisteredCommandTree(arg: {
    readonly node: { readonly name: string; readonly options?: readonly APIApplicationCommandOption[] };
    readonly parentRoute: readonly string[];
    readonly getHandler: (route: string) => THandler | undefined;
}): THandlerTree<THandler> {
    const route = [...arg.parentRoute, arg.node.name];
    const children = arg.node.options?.filter(
        (option) =>
            option.type === ApplicationCommandOptionType.Subcommand ||
            option.type === ApplicationCommandOptionType.SubcommandGroup,
    );

    if (children?.length) {
        return Object.fromEntries(
            children.map((child) => [
                child.name,
                buildRegisteredCommandTree({ node: child, parentRoute: route, getHandler: arg.getHandler }),
            ]),
        );
    }

    const key = route.join(" ");
    const handler = arg.getHandler(key);
    if (!handler) {
        throw new Error(`Missing command config for /${key}.`);
    }
    return handler;
}
