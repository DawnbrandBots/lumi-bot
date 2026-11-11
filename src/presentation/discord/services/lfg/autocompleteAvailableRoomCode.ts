import type { AutocompleteRoomCode } from "./autocompleteRoomCode/autocompleteRoomCodeBase.ts";
import autocompleteRoomCodeBase from "./autocompleteRoomCode/autocompleteRoomCodeBase.ts";

export const autocompleteAvailableRoomCode: AutocompleteRoomCode = (dependencies, interaction) =>
    autocompleteRoomCodeBase(dependencies, { interaction, omitFullRooms: true });

export default autocompleteAvailableRoomCode;
