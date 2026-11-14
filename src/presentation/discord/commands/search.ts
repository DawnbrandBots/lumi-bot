import ESearchCommandResultKind from "./search/resultKinds.ts";
import type { TSearchCommandBase } from "./search/types.ts";

export const search: TSearchCommandBase<"useCases.search.resolveSearchInput"> = async function (arg, interaction) {
    const result = await arg.useCases.search.resolveSearchInput(interaction.options.terms);
    return {
        kind: ESearchCommandResultKind.APPLICATION_RESULT,
        result,
        showResponse: interaction.options.show_response === true,
    };
};
