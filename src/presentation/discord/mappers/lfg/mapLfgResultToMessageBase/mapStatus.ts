import type { ELfgResultKind } from "../../../../../application/lfg/types.ts";
import type { TLfgCaseArg } from "../mapLfgResultToMessageBase.types.ts";
import { createNeutralMessage } from "../../../../../presentation/discord/message.ts";
import formatStatus from "../formatStatus.ts";

export default function mapStatus(arg: TLfgCaseArg<ELfgResultKind.STATUS>) {
    {
        return createNeutralMessage({
            embed: { description: formatStatus(arg.result.value) },
        });
    }
}
