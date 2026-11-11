import type { TApplicationRepositories } from "../../repositories.types.ts";
import type TLfgServices from "./TLfgServices.ts";

type TLfgDependencies = {
    readonly repositories: TApplicationRepositories;
    readonly services: TLfgServices;
};

export default TLfgDependencies;
