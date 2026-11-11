import type { ESearchResultKind } from "../../../../../application/search/types.ts";
import { createPositiveMessage } from "../../../message.ts";
import mapSearchSuccessValueToMessages from "../mapSearchSuccessValueToMessages.ts";
import type { TSearchMapperResultOfKind } from "../mapSearchResultToMessages.types.ts";

export default function mapSuccess(result: TSearchMapperResultOfKind<ESearchResultKind.SUCCESS>) {
    const { reply, followUps } = mapSearchSuccessValueToMessages(result.value);
    return { reply: createPositiveMessage(reply), followUps };
}
