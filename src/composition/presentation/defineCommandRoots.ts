import { mapValues } from "remeda";
import type {
    TCheckedInteraction,
    TCommandAccessCheck,
    TParsedCommandRunHandler,
} from "../../presentation/discord/commands/types.ts";
import type { THandler, THandlerTree } from "../utils/getHandlerAtRoute.ts";
import defineCommandRoot, { type TCommandRoot } from "./defineCommandRoot.ts";

export type TCommandRootConfig = {
    readonly accessChecks?: readonly TCommandAccessCheck[];
    readonly commands: THandlerTree<THandler>;
    readonly wrapCommand: (command: never) => TParsedCommandRunHandler<never, never>;
};

type TValidatedRoot<Config extends TCommandRootConfig> = {
    readonly commands: THandlerTree<Parameters<Config["wrapCommand"]>[0]>;
    readonly wrapCommand: (
        command: Parameters<Config["wrapCommand"]>[0],
    ) => TParsedCommandRunHandler<
        TCheckedInteraction<
            Config extends { readonly accessChecks: infer Checks extends readonly TCommandAccessCheck[] }
                ? Checks
                : readonly []
        >,
        never
    >;
};

export default function defineCommandRoots<const Config extends Readonly<Record<string, TCommandRootConfig>>>(
    config: Config & { readonly [Name in keyof Config]: TValidatedRoot<Config[Name]> },
) {
    return mapValues<Config, TCommandRoot>(config, (root: TCommandRootConfig) => {
        // Each entry's command and checked interaction types were validated before iterating the configs.
        const normalized = {
            ...root,
            accessChecks: root.accessChecks ?? [],
        } as Parameters<typeof defineCommandRoot<readonly TCommandAccessCheck[], THandler, never>>[0];

        return defineCommandRoot(normalized);
    });
}
