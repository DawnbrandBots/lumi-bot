import type { THandler } from "../../utils/getHandlerAtRoute.ts";
import COMMAND_WRAPPERS from "../commandWrappers.ts";

export default function getCommandWrapper(commandName: string): THandler | undefined {
    const wrappers: Record<string, THandler> = COMMAND_WRAPPERS;
    return wrappers[commandName];
}
