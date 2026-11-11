import { SEARCH_MAX_INPUT_LENGTH } from "../../../application/search/constants.ts";
import { ESearchResultKind } from "../../../application/search/types.ts";
import type { TSearchUseCases } from "../../../application/search/useCases.types.ts";
import { createErrorMessage, createNegativeMessage, createPositiveMessage } from "../message.ts";
import mapSearchSuccessValueToMessages from "./search/mapSearchSuccessValueToMessages.ts";

function mapSearchResultToMessages(result: Awaited<ReturnType<TSearchUseCases["resolveSearchInput"]>>) {
    switch (result.kind) {
        case ESearchResultKind.SUCCESS: {
            const { reply, followUps } = mapSearchSuccessValueToMessages(result.value);
            return { reply: createPositiveMessage(reply), followUps };
        }
        case ESearchResultKind.INPUT_TOO_LONG:
            return {
                reply: createNegativeMessage({
                    embed: {
                        description: `Input too long. Maximum is ${SEARCH_MAX_INPUT_LENGTH} characters.`,
                    },
                }),
            };
        case ESearchResultKind.NO_RESULT:
            return {
                reply: createNegativeMessage({
                    embed: {
                        description: "Search yielded no result",
                    },
                }),
            };
        case ESearchResultKind.FOUND_BY_ENGINE_BUT_NOT_BY_DB:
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
}

export default mapSearchResultToMessages;
