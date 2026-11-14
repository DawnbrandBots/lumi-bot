import EHelpCommandResultKind from "./help/resultKinds.ts";

export default function help() {
    return { kind: EHelpCommandResultKind.HELP };
}
