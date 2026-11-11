import { inlineCode } from "discord.js";
import {
    LFG_COMMAND_NAME,
    LFG_LEAVE_SUBCOMMAND_NAME,
} from "../../../../../presentation/discord/commands/lfg/constants.ts";
import { createNegativeMessage } from "../../../../../presentation/discord/message.ts";

export default function mapCannotKickYourself() {
    return createNegativeMessage({
        embed: {
            description: `Use ${inlineCode(`${LFG_COMMAND_NAME} ${LFG_LEAVE_SUBCOMMAND_NAME}`)} to leave your room.`,
        },
    });
}
