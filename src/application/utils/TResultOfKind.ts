type TResultOfKind<ValueByKind, Kind extends keyof ValueByKind> = Kind extends keyof ValueByKind
    ? ValueByKind[Kind] extends never
        ? { readonly kind: Kind }
        : { readonly kind: Kind; readonly value: ValueByKind[Kind] }
    : never;

export default TResultOfKind;
