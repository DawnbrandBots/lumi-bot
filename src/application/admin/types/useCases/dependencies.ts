import type { TApplicationRepositories } from "../../../repositories.types.ts";

type TAdminUseCaseDependencies = {
    readonly repositories: TApplicationRepositories;
};

export default TAdminUseCaseDependencies;
