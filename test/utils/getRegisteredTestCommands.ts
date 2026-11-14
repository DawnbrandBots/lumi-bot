import { allCommandRegistrationData } from "../../src/presentation/discord/commandRegistrationData.ts";
import { COMMANDS } from "../../src/composition/presentation/commands.ts";
import getCommandRunHandler from "../../src/composition/presentation/getCommandRunHandler.ts";
import wrapTestCommandTree from "./getRegisteredTestCommands/wrapTestCommandTree.ts";

export const getRegisteredCommandRunHandler = getCommandRunHandler({
    commands: COMMANDS,
    registrationData: allCommandRegistrationData,
});

export default function getRegisteredTestCommands() {
    return wrapTestCommandTree({ tree: COMMANDS, route: [], getHandler: getRegisteredCommandRunHandler });
}
