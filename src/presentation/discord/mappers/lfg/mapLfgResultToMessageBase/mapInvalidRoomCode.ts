import {
    FRIEND_BATTLE_CODE_MAXIMUM_LENGTH,
    FRIEND_BATTLE_CODE_MINIMUM_LENGTH,
} from "../../../../../domain/game/constants.ts";
import { createNegativeMessage } from "../../../../../presentation/discord/message.ts";

export default function mapInvalidRoomCode() {
    return createNegativeMessage({
        embed: {
            description: `Room codes must be between ${FRIEND_BATTLE_CODE_MINIMUM_LENGTH} and ${FRIEND_BATTLE_CODE_MAXIMUM_LENGTH} characters.`,
        },
    });
}
