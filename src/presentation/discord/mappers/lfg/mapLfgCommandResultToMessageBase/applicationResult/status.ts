import type { ELfgResultKind } from "../../../../../../application/lfg/types.ts";
import type { TLfgCaseArg } from "../applicationResult.types.ts";
import { createNeutralMessage } from "../../../../message.ts";
import formatStatus from "../../formatStatus.ts";

export default function status(arg: TLfgCaseArg<ELfgResultKind.STATUS>) {
    {
        return createNeutralMessage({
            embed: { description: formatStatus(arg.result.value) },
        });
    }
}
