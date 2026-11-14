import type { ESearchResultKind } from "../../../../../application/search/types.ts";
import { createPositiveMessage } from "../../../message.ts";
import successValue from "./success/success.ts";
import type { TSearchMapperResultOfKind } from "../types/applicationResult.ts";

export default function success(result: TSearchMapperResultOfKind<ESearchResultKind.SUCCESS>) {
    const { reply, followUps } = successValue(result.value);
    return { reply: createPositiveMessage(reply), followUps };
}
