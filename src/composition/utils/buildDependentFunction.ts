export default function buildDependentFunction<Dependencies, Argument, Return>(
    dependencies: Dependencies,
    functionToBind: (dependencies: Dependencies, arg: Argument) => Return,
): (arg: Argument) => Return {
    return (arg) => functionToBind(dependencies, arg);
}
