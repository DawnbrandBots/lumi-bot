import type { ESearchResultKind } from "../../../../../application/search/types.ts";
import { createPositiveMessage } from "../../../message.ts";
import mapSearchSuccessValueToMessages from "./success/mapSearchSuccessValueToMessages.ts";
import type { TSearchMapperResultOfKind } from "../mapSearchResultToMessages.types.ts";

export default function success(result: TSearchMapperResultOfKind<ESearchResultKind.SUCCESS>) {
    const { reply, followUps } = mapSearchSuccessValueToMessages(result.value);
    return { reply: createPositiveMessage(reply), followUps };
}
