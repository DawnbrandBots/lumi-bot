import type { AutocompleteInteraction, CacheType } from "discord.js";
import { vi } from "vitest";
import type {
    TCommandAutocompleteHandler,
    TCommandAutocompleteRegistry,
} from "../../../../../../src/presentation/discord/commands/types.ts";
import type {
    nestedCommandCommandRegistrationData,
    plainCommandCommandRegistrationData,
    rootCommandCommandRegistrationData,
} from "../types.ts";

export const rootAutocomplete = vi.fn<TCommandAutocompleteHandler>();
export const findAutocomplete = vi.fn<TCommandAutocompleteHandler>();
export const moveAutocomplete = vi.fn<TCommandAutocompleteHandler>();

type TAllCommandCommandRegistrationData =
    | typeof rootCommandCommandRegistrationData
    | typeof nestedCommandCommandRegistrationData
    | typeof plainCommandCommandRegistrationData;

export const autocompleteHandlers = {
    search: {
        query: rootAutocomplete,
    },
    rooms: {
        find: {
            query: findAutocomplete,
        },
        admin: {
            move: {
                destination: moveAutocomplete,
            },
        },
    },
    // TODO: can we simply NOT require specifying the property at all?
    plain: {},
} satisfies TCommandAutocompleteRegistry<TAllCommandCommandRegistrationData>;

export function getMockAutocompleteInteraction({
    commandName,
    focusedOption,
    subcommand = null,
    subcommandGroup = null,
}: {
    commandName: string;
    focusedOption: string;
    subcommand?: string | null;
    subcommandGroup?: string | null;
}) {
    return {
        commandName,
        options: {
            getFocused: () => ({ name: focusedOption, value: "" }),
            getSubcommand: () => subcommand,
            getSubcommandGroup: () => subcommandGroup,
        },
    } as unknown as AutocompleteInteraction<CacheType>;
}
