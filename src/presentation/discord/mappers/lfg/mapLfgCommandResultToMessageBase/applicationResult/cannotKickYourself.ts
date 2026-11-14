import { inlineCode } from "discord.js";
import { LFG_COMMAND_NAME, LFG_LEAVE_SUBCOMMAND_NAME } from "../../../../commands/lfg/constants.ts";
import { createNegativeMessage } from "../../../../message.ts";

export default function cannotKickYourself() {
    return createNegativeMessage({
        embed: {
            description: `Use ${inlineCode(`${LFG_COMMAND_NAME} ${LFG_LEAVE_SUBCOMMAND_NAME}`)} to leave your room.`,
        },
    });
}
