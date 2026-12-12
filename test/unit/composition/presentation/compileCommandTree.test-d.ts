import { COMMAND_DEFINITIONS, ECommand } from "../../../../src/composition/presentation/commandDefinitions.ts";
import compileCommandTree from "../../../../src/composition/presentation/compileCommandTree.ts";

const links = COMMAND_DEFINITIONS[ECommand.LINKS];

compileCommandTree({
    ...COMMAND_DEFINITIONS,
    // @ts-expect-error The links wrapper expects the LINKS outcome.
    [ECommand.LINKS]: { ...links, handling: { ...links.handling, value: { kind: "HELP" } } },
});
