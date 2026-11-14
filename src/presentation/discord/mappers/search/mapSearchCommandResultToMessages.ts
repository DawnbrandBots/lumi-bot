import type TSearchCommandResult from "../../commands/search/result.ts";
import mapSearchResultToMessages from "./mapSearchResultToMessages.ts";

export default function mapSearchCommandResultToMessages(outcome: TSearchCommandResult) {
    return mapSearchResultToMessages(outcome.result);
}
