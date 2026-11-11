import { createErrorMessage } from "../../message.ts";

export default function createInvalidLfgSubcommandMessageBase() {
    return createErrorMessage({
        embed: {
            description: "Please specify a valid subcommand.",
        },
    });
}
