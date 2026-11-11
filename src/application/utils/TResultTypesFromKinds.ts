import type TResultOfKind from "./TResultOfKind.ts";

type TResultTypesFromKinds<Specs, ValueByKind, Kind extends keyof ValueByKind> = {
    [Name in keyof Specs]: Specs[Name] extends Kind ? TResultOfKind<ValueByKind, Specs[Name]> : Specs[Name];
};

export default TResultTypesFromKinds;
