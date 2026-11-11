import type { BaseMessageOptions } from "discord.js";
import { ESearchResultKind } from "../../../../application/search/types.ts";
import functify from "../../../../utils/functify.ts";
import foundByEngineButNotByDb from "./mapSearchResultToMessages/foundByEngineButNotByDb.ts";
import inputTooLong from "./mapSearchResultToMessages/inputTooLong.ts";
import noResult from "./mapSearchResultToMessages/noResult.ts";
import success from "./mapSearchResultToMessages/success.ts";
import type { TSearchMapperResultOfKind } from "./mapSearchResultToMessages.types.ts";

type TSearchMappedMessage = {
    reply: ReturnType<typeof success>["reply"];
    followUps?: BaseMessageOptions[];
};

type TSearchResultHandlers = {
    [Kind in ESearchResultKind]: (result: TSearchMapperResultOfKind<Kind>) => TSearchMappedMessage;
};

const SEARCH_RESULT_HANDLERS: TSearchResultHandlers = {
    [ESearchResultKind.SUCCESS]: success,
    [ESearchResultKind.INPUT_TOO_LONG]: inputTooLong,
    [ESearchResultKind.NO_RESULT]: noResult,
    [ESearchResultKind.FOUND_BY_ENGINE_BUT_NOT_BY_DB]: foundByEngineButNotByDb,
};

const getSearchResultHandler = functify(SEARCH_RESULT_HANDLERS);

export default function mapSearchResultToMessages<Kind extends ESearchResultKind>(
    result: TSearchMapperResultOfKind<Kind>,
) {
    return getSearchResultHandler(result.kind)(result);
}
