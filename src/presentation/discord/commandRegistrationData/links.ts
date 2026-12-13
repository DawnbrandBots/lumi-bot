import { DISCORD_COMMAND_DEFAULTS } from "../commands/constants.ts";
import type { ICommandRegistrationData } from "../commands/types.ts";
import { SHOW_RESPONSE_OPTION } from "./shared.ts";

export const linksCommandCommandRegistrationData = {
    ...DISCORD_COMMAND_DEFAULTS,
    name: "links",
    description: "Displays official Fire Emblem Shadows links.",
    options: [SHOW_RESPONSE_OPTION],
} as const satisfies ICommandRegistrationData;
