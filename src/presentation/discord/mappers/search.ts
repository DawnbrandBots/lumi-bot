import ESearchCommandResultKind from "../commands/search/resultKinds.ts";
import type TSearchCommandResult from "../commands/search/result.ts";
import functify from "../../../utils/functify.ts";
import applicationResult from "./search/applicationResult.ts";

const getHandler = functify({ [ESearchCommandResultKind.APPLICATION_RESULT]: applicationResult });

export default function search(outcome: TSearchCommandResult) {
    return getHandler(outcome.kind)(outcome);
}
