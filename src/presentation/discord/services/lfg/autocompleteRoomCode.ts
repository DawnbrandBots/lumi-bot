import type { AutocompleteRoomCode } from "./autocompleteRoomCode/autocompleteRoomCodeBase.ts";
import autocompleteRoomCodeBase from "./autocompleteRoomCode/autocompleteRoomCodeBase.ts";

export const autocompleteRoomCode: AutocompleteRoomCode = (dependencies, interaction) =>
    autocompleteRoomCodeBase(dependencies, { interaction, omitFullRooms: false });

export default autocompleteRoomCode;
