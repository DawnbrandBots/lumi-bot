import type { MaybePromise } from "../../utils/types.ts";
import type { TCommandInput } from "../../presentation/discord/commands/options.types.ts";
import { mapValues } from "remeda";
import type {
    TCheckedInteraction,
    TCommandAccessCheck,
    TCommandDependencies,
    TOutcomeResponder,
} from "../../presentation/discord/commands/types.ts";
import type { THandler, THandlerTree } from "../utils/getHandlerAtRoute.ts";
import defineCommandRoot, { type TCommandRoot } from "./defineCommandRoot.ts";

export type TCommandRootConfig = {
    readonly accessChecks?: readonly TCommandAccessCheck[];
    readonly commands: THandlerTree<THandler>;
    readonly respond: TOutcomeResponder<never, never>;
};

type TRootInteraction<Config extends TCommandRootConfig> = TCheckedInteraction<
    Config extends { readonly accessChecks: infer Checks extends readonly TCommandAccessCheck[] } ? Checks : readonly []
>;
type TRootOutcome<Config extends TCommandRootConfig> = Parameters<Config["respond"]>[0]["outcome"];

type TValidatedRoot<Config extends TCommandRootConfig> = {
    readonly commands: THandlerTree<
        (
            dependencies: TCommandDependencies,
            input: TCommandInput<TRootInteraction<Config>, never>,
        ) => MaybePromise<TRootOutcome<Config>>
    >;
    readonly respond: TOutcomeResponder<TRootInteraction<Config>, TRootOutcome<Config>>;
};

export default function defineCommandRoots<const Config extends Readonly<Record<string, TCommandRootConfig>>>(
    config: Config & { readonly [Name in keyof Config]: TValidatedRoot<Config[Name]> },
) {
    return mapValues<Config, TCommandRoot>(config, (root: TCommandRootConfig) => {
        // Each entry's command and checked interaction types were validated before iterating the configs.
        const normalized = {
            ...root,
            accessChecks: root.accessChecks ?? [],
        } as Parameters<typeof defineCommandRoot<readonly TCommandAccessCheck[], never, unknown>>[0];

        return defineCommandRoot(normalized);
    });
}
