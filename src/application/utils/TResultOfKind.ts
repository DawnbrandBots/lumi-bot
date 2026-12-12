type TResultOfKind<Payloads, Kind extends keyof Payloads> = Kind extends keyof Payloads
    ? Payloads[Kind] extends never
        ? { readonly kind: Kind }
        : { readonly kind: Kind; readonly value: Payloads[Kind] }
    : never;

export default TResultOfKind;
