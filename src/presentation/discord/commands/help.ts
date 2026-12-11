export enum EHelpCommandResultKind {
    HELP = "HELP",
}

export default function help() {
    return { kind: EHelpCommandResultKind.HELP };
}
