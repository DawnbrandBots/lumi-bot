import { SEARCH_MAX_INPUT_LENGTH } from "../../../../../application/search/constants.ts";
import { createNegativeMessage } from "../../../message.ts";

export default function mapInputTooLong() {
    return {
        reply: createNegativeMessage({
            embed: { description: `Input too long. Maximum is ${SEARCH_MAX_INPUT_LENGTH} characters.` },
        }),
    };
}
