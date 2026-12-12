import type TResultOfKind from "./TResultOfKind.ts";

type TResultTypesFromKinds<Specs extends { [Name in keyof Specs]: keyof Payloads }, Payloads> = {
    readonly [Name in keyof Specs]: TResultOfKind<Payloads, Specs[Name]>;
};

export default TResultTypesFromKinds;
