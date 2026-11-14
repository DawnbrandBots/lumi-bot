import type { THandler } from "../../utils/getHandlerAtRoute.ts";
import COMMAND_WRAPPERS from "../commandWrappers.ts";
import functify from "../../../utils/functify.ts";

const wrappers: Record<string, THandler> = COMMAND_WRAPPERS;
const getWrapper = functify(wrappers);

export default function getCommandWrapper(commandName: string): THandler | undefined {
    return getWrapper(commandName);
}
