import type { BaseMessageOptions } from "discord.js";
import { ESearchResultKind } from "../../../../application/search/types.ts";
import functify from "../../../../utils/functify.ts";
import foundByEngineButNotByDb from "./applicationResult/foundByEngineButNotByDb.ts";
import inputTooLong from "./applicationResult/inputTooLong.ts";
import noResult from "./applicationResult/noResult.ts";
import success from "./applicationResult/success.ts";
import type { TSearchMapperResultOfKind } from "./types/applicationResult.ts";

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

export default function applicationResult<Kind extends ESearchResultKind>(arg: {
    readonly result: TSearchMapperResultOfKind<Kind>;
}) {
    return getSearchResultHandler(arg.result.kind)(arg.result);
}
