import ELinksCommandResultKind from "../commands/links/resultKinds.ts";
import functify from "../../../utils/functify.ts";
import linksCase from "./links/links.ts";

const getHandler = functify({ [ELinksCommandResultKind.LINKS]: linksCase });

export default function links(outcome: { readonly kind: ELinksCommandResultKind }) {
    return getHandler(outcome.kind)();
}
