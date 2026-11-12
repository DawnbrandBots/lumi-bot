import type TAdminUseCaseArgs from "./useCases/args.ts";
import type TAdminResultTypes from "./useCases/results.ts";

type TAdminUseCases = {
    readonly [Name in keyof TAdminUseCaseArgs]: (arg: TAdminUseCaseArgs[Name]) => Promise<TAdminResultTypes[Name]>;
};

export default TAdminUseCases;
