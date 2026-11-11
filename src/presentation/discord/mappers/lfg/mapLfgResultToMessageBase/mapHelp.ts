import { bold, unorderedList } from "discord.js";
import { AMOUNT_OF_PLAYERS_IN_A_BATTLE } from "../../../../../domain/game/constants.ts";
import formatCommand from "../../../commands/formatCommand.ts";
import {
    LFG_CHANGE_CODE_SUBCOMMAND_NAME,
    LFG_COMMAND_NAME,
    LFG_CREATE_SUBCOMMAND_NAME,
    LFG_DISBAND_SUBCOMMAND_NAME,
    LFG_JOIN_SUBCOMMAND_NAME,
    LFG_KICK_SUBCOMMAND_NAME,
    LFG_LEAVE_SUBCOMMAND_NAME,
    LFG_PING_ROOM_SUBCOMMAND_NAME,
    LFG_PING_SUBCOMMAND_NAME,
    LFG_STATUS_SUBCOMMAND_NAME,
    LFG_TRANSFER_SUBCOMMAND_NAME,
} from "../../../commands/lfg/constants.ts";
import { createNeutralMessage } from "../../../message.ts";

const LFG_HELP_DESCRIPTION = `${formatCommand([LFG_COMMAND_NAME])} groups subcommands for managing ${bold("rooms")} for Friend Battles.

Rooms:
${unorderedList([
    `are groups of up to ${AMOUNT_OF_PLAYERS_IN_A_BATTLE} players,`,
    `have a code which should be used in Friend Battles,`,
    `have an ${bold("owner")} with additional privileges within the group.`,
])}

Want to play? First check ${formatCommand([LFG_COMMAND_NAME, LFG_STATUS_SUBCOMMAND_NAME])} for vacant spots in existing rooms. Ask active players whether you can join them!

Use ${formatCommand([LFG_COMMAND_NAME, LFG_JOIN_SUBCOMMAND_NAME])} to join a room, or ${formatCommand([LFG_COMMAND_NAME, LFG_CREATE_SUBCOMMAND_NAME])} to create one as the owner.

Still missing players? Use ${formatCommand([LFG_COMMAND_NAME, LFG_PING_SUBCOMMAND_NAME])} to ping users who have a role dedicated to LFG.
${formatCommand([LFG_COMMAND_NAME, LFG_PING_SUBCOMMAND_NAME])} enters a cooldown period for the pinged role after use.

While in a room, you may use ${formatCommand([LFG_COMMAND_NAME, LFG_PING_ROOM_SUBCOMMAND_NAME])} to ping all players in your room. Use it to draw your partners' attention before sending a message, like to announce you are going to leave soon.

When you are done playing, use ${formatCommand([LFG_COMMAND_NAME, LFG_LEAVE_SUBCOMMAND_NAME])} so other players can see that you are not playing anymore.

In general, please encourage each other to ensure that ${formatCommand([LFG_COMMAND_NAME, LFG_STATUS_SUBCOMMAND_NAME])}'s output is always up-to-date.

A room owner may also use the following commands:
${unorderedList([
    `${formatCommand([LFG_COMMAND_NAME, LFG_DISBAND_SUBCOMMAND_NAME])}: Delete their room.`,
    `${formatCommand([LFG_COMMAND_NAME, LFG_CHANGE_CODE_SUBCOMMAND_NAME])}: Change their room's code.`,
    `${formatCommand([LFG_COMMAND_NAME, LFG_KICK_SUBCOMMAND_NAME])}: Kick a player from their room.`,
    `${formatCommand([LFG_COMMAND_NAME, LFG_TRANSFER_SUBCOMMAND_NAME])}: Transfer ownership to another player in their room.`,
])}

Ownership is automatically transferred when the owner leaves the room.
Rooms are deleted when all players leave.

${formatCommand([LFG_COMMAND_NAME])} subcommands may be used in any channel without fear of spamming as all responses are visible to the user only.

${formatCommand([LFG_COMMAND_NAME, LFG_STATUS_SUBCOMMAND_NAME])} also displays the server's config for the LFG feature as set by admins:
${unorderedList([
    `${bold("LFG channel")}: channel to which will be sent a public copy of all responses returned by ${formatCommand([LFG_COMMAND_NAME])} subcommands following successful execution.`,
    `${bold("LFG roles")}: roles which may be pinged by ${formatCommand([LFG_COMMAND_NAME, LFG_PING_SUBCOMMAND_NAME])}.`,
    `${bold("LFG roles ping cooldown")}: time between pings for each role.`,
])}

Have fun!!`;

export default function mapHelp() {
    return createNeutralMessage({
        embed: { description: LFG_HELP_DESCRIPTION },
    });
}
