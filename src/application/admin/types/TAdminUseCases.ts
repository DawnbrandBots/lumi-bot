import type TAdminUseCaseArgs from "./TAdminUseCaseArgs.ts";
import type TAdminResultTypes from "./TAdminResultTypes.ts";

type TAdminUseCases = {
    readonly [Name in keyof TAdminUseCaseArgs]: (arg: TAdminUseCaseArgs[Name]) => Promise<TAdminResultTypes[Name]>;
};

export default TAdminUseCases;
