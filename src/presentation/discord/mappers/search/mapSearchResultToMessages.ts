import type { BaseMessageOptions } from "discord.js";
import { ESearchResultKind } from "../../../../application/search/types.ts";
import functify from "../../../../utils/functify.ts";
import mapFoundByEngineButNotByDb from "./mapSearchResultToMessages/mapFoundByEngineButNotByDb.ts";
import mapInputTooLong from "./mapSearchResultToMessages/mapInputTooLong.ts";
import mapNoResult from "./mapSearchResultToMessages/mapNoResult.ts";
import mapSuccess from "./mapSearchResultToMessages/mapSuccess.ts";
import type { TSearchMapperResultOfKind } from "./mapSearchResultToMessages.types.ts";

type TSearchMappedMessage = {
    reply: ReturnType<typeof mapSuccess>["reply"];
    followUps?: BaseMessageOptions[];
};

type TSearchResultHandlers = {
    [Kind in ESearchResultKind]: (result: TSearchMapperResultOfKind<Kind>) => TSearchMappedMessage;
};

const SEARCH_RESULT_HANDLERS: TSearchResultHandlers = {
    [ESearchResultKind.SUCCESS]: mapSuccess,
    [ESearchResultKind.INPUT_TOO_LONG]: mapInputTooLong,
    [ESearchResultKind.NO_RESULT]: mapNoResult,
    [ESearchResultKind.FOUND_BY_ENGINE_BUT_NOT_BY_DB]: mapFoundByEngineButNotByDb,
};

const getSearchResultHandler = functify(SEARCH_RESULT_HANDLERS);

export default function mapSearchResultToMessages<Kind extends ESearchResultKind>(
    result: TSearchMapperResultOfKind<Kind>,
) {
    return getSearchResultHandler(result.kind)(result);
}
