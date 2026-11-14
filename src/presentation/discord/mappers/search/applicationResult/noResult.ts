import { createNegativeMessage } from "../../../message.ts";

export default function noResult() {
    return { reply: createNegativeMessage({ embed: { description: "Search yielded no result" } }) };
}
