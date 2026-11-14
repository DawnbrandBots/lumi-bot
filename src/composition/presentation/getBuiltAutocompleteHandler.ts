import type {
    TAutocompleteHandlerGetter,
    TBuiltCommandAutocompleteHandler,
    TCommandAutocompleteHandler,
    TCommandDependencies,
} from "../../presentation/discord/commands/types.ts";
import buildDependentFunction from "../utils/buildDependentFunction.ts";
import { AUTOCOMPLETE } from "./autocomplete.ts";
import getAutocompleteHandler from "./getAutocompleteHandler.ts";

const getHandler = getAutocompleteHandler<TCommandAutocompleteHandler<TCommandDependencies>>(AUTOCOMPLETE);

export default function getBuiltAutocompleteHandler(
    dependencies: TCommandDependencies,
): TAutocompleteHandlerGetter<TBuiltCommandAutocompleteHandler> {
    return (interaction) => {
        const handler = getHandler(interaction);
        return handler ? buildDependentFunction(dependencies, handler) : undefined;
    };
}
