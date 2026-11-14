import type { TAllCommandRegistrationData } from "../../presentation/discord/commandRegistrationData.ts";
import type { THandler } from "../utils/getHandlerAtRoute.ts";
import wrapAdminCommand from "./commandWrappers/wrapAdminCommand.ts";
import wrapHelpCommand from "./commandWrappers/wrapHelpCommand.ts";
import wrapLfgCommand from "./commandWrappers/wrapLfgCommand.ts";
import wrapLfgManageCommand from "./commandWrappers/wrapLfgManageCommand.ts";
import wrapLinksCommand from "./commandWrappers/wrapLinksCommand.ts";
import wrapSearchCommand from "./commandWrappers/wrapSearchCommand.ts";

const COMMAND_WRAPPERS = {
    admin: wrapAdminCommand,
    lfg: wrapLfgCommand,
    "lfg-manage": wrapLfgManageCommand,
    search: wrapSearchCommand,
    help: wrapHelpCommand,
    links: wrapLinksCommand,
} satisfies Record<TAllCommandRegistrationData["name"], THandler>;

export default COMMAND_WRAPPERS;
