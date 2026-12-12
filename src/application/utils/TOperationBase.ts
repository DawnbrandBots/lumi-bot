import type { Paths, PickDeep } from "type-fest";

type TOperationBase<
    Dependencies,
    Operation extends (arg: never) => unknown,
    DependencyPaths extends Paths<Dependencies>,
> = (dependencies: PickDeep<Dependencies, DependencyPaths>, arg: Parameters<Operation>[0]) => ReturnType<Operation>;

export default TOperationBase;
