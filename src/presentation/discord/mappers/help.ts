import EHelpCommandResultKind from "../commands/help/resultKinds.ts";
import functify from "../../../utils/functify.ts";
import helpCase from "./help/help.ts";

const getHandler = functify({ [EHelpCommandResultKind.HELP]: helpCase });

export default function help(outcome: { readonly kind: EHelpCommandResultKind }) {
    return getHandler(outcome.kind)();
}
