export enum ELinksCommandResultKind {
    LINKS = "LINKS",
}

export default function links() {
    return { kind: ELinksCommandResultKind.LINKS };
}
