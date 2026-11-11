import { createNegativeMessage } from "../../../message.ts";

export default function mapNoResult() {
    return { reply: createNegativeMessage({ embed: { description: "Search yielded no result" } }) };
}
