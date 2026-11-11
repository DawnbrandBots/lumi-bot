import type { ESearchResultKind } from "../../../../../application/search/types.ts";
import { createErrorMessage } from "../../../message.ts";
import type { TSearchMapperResultOfKind } from "../mapSearchResultToMessages.types.ts";

export default function mapFoundByEngineButNotByDb(
    result: TSearchMapperResultOfKind<ESearchResultKind.FOUND_BY_ENGINE_BUT_NOT_BY_DB>,
) {
    return {
        reply: createErrorMessage({
            embed: {
                description: "Result found in search engine but not in database",
                fields: [
                    { name: "Entity kind", value: result.value.kind, inline: true },
                    { name: "Id", value: result.value.id, inline: true },
                ],
            },
        }),
    };
}
