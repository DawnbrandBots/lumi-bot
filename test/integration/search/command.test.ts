import { handleCommandInteraction } from "../../../src/presentation/discord/eventHandlers/interactions/command.ts";
import { ApplicationCommandOptionType } from "discord.js";
import type { EntityManager } from "@mikro-orm/sqlite";
import {
    MessageFlags,
    type CacheType,
    type ChatInputCommandInteraction,
    type InteractionReplyOptions,
} from "discord.js";
import { afterAll, beforeAll, describe, expect, test, vi } from "vitest";
import { composeApplication } from "../../../src/composition/application.ts";
import { composeInfrastructure } from "../../../src/composition/infrastructure.ts";
import { createSearchEngine } from "../../../src/composition/infrastructure/search.ts";
import { COMMANDS } from "../../../src/composition/presentation/commands.ts";
import getCommandRunHandler from "../../../src/composition/presentation/getCommandRunHandler.ts";
import type { TSearchIndexEntry } from "../../../src/domain/search/types.ts";
import type { ISearchEngine } from "../../../src/infrastructure/search/types.ts";
import { SEARCH_TERMS_OPTION_NAME } from "../../../src/presentation/discord/commands/search/constants.ts";
import { UNUSED_DISCORD_CLIENT } from "../../utils/discord.ts";
import { initTestGameOrm } from "../../utils/orm.ts";

let orm: Awaited<ReturnType<typeof initTestGameOrm>>;
let em: EntityManager;
let searchEngine: ISearchEngine<TSearchIndexEntry>;
let searchCommand: (interaction: ChatInputCommandInteraction) => Promise<void>;

beforeAll(async () => {
    orm = await initTestGameOrm();
    em = orm.em.fork({ useContext: true });
    searchEngine = await createSearchEngine({ em });
    const { queries, repositories, discord, withinTransaction } = composeInfrastructure({
        em,
        searchEngine,
        discordClient: UNUSED_DISCORD_CLIENT,
    });
    const { useCases } = composeApplication({
        queries,
        repositories,
        discord,
        useCaseMiddleware: withinTransaction,
    });
    const getRawCommandRunHandler = getCommandRunHandler(COMMANDS);
    searchCommand = (interaction) => {
        const command = getRawCommandRunHandler(interaction);
        if (!command) {
            throw new Error("No run handler found for test interaction.");
        }
        return handleCommandInteraction({
            interaction,
            getCommandRunHandler: () => command,
            dependencies: { useCases },
        });
    };
});

afterAll(async () => {
    await orm.close();
});

// TODO: all that setup just to test some spells' descriptions feels wrong now
describe("search command messages", () => {
    test.each([
        ["Elfire", "plain damage"],
        ["Dark Tetrafire", "countdown before damage"],
        ["Self Mend", "single-tile self heal"],
        ["Self Cross Shield", "area self-targeted status"],
        ["Crossedge Boost EX", "stat effect only for"],
        ["Trinity Shield Edge EX", "shared status intro"],
        ["Dark Crossfire + Tome", "countdown with shared status intro"],
        ["Thunder Self Edge EX", "mixed damage and status"],
        ["Crosswind Grav EX", "limits stat status effect"],
        ["Dual Invigorate EX", "dual spell"],
        ["Axe Fighter + Infantry", "summon"],
        ["Heal Warp EX", "warp"],
        ["Tetrathunder Wall EX", "obstacles"],
        ["Dark Cross Poison Patch", "tile"],
        ["Slow Self Shield EX", "cooldown increasing spell effect"],
        ["Dark Harm Sword Fighter", "damage-over-time effect dealing damage only once"],
        ["Crosswind Lock EX", "conditional rock obstacle summon on shape different than damaging effect's"],
        ["Black Luna EX", "form dependent spell effects"],
        ["Shark Fang EX", "form dependent spell effects AND only status effects"],
    ])("returns the complete %s message (%s)", async (name) => {
        const reply = vi.fn();
        const followUp = vi.fn();
        const interaction = {
            isChatInputCommand: () => true,
            commandName: "search",
            options: {
                get: (name: string) => {
                    const options: Readonly<Record<string, { type: ApplicationCommandOptionType }>> = {
                        [SEARCH_TERMS_OPTION_NAME]: { type: ApplicationCommandOptionType.String },
                        ["show_response"]: { type: ApplicationCommandOptionType.Boolean },
                    };
                    return options[name] ?? null;
                },
                getSubcommandGroup: () => null,
                getSubcommand: () => null,
                getString: (optionName: string) => (optionName === SEARCH_TERMS_OPTION_NAME ? name : null),
                getBoolean: () => true,
            },
            reply,
            followUp,
        } as unknown as ChatInputCommandInteraction<CacheType>;

        await searchCommand(interaction);

        expect(reply).toHaveBeenCalledOnce();
        expect(followUp).not.toHaveBeenCalled();
        expect(reply.mock.calls[0]?.[0]).toMatchSnapshot();
    });
});

test.each([true, false, null])(
    "sends the music reply before the source link with show-response %s",
    async (showResponse) => {
        const reply = vi.fn<(message: InteractionReplyOptions) => void>();
        const followUp = vi.fn<(message: InteractionReplyOptions) => void>();
        const interaction = {
            isChatInputCommand: () => true,
            commandName: "search",
            options: {
                get: (name: string) => {
                    const options: Readonly<Record<string, { type: ApplicationCommandOptionType }>> = {
                        [SEARCH_TERMS_OPTION_NAME]: { type: ApplicationCommandOptionType.String },
                        ["show_response"]: { type: ApplicationCommandOptionType.Boolean },
                    };
                    return options[name] ?? null;
                },
                getSubcommandGroup: () => null,
                getSubcommand: () => null,
                getString: () => "The World of Beasts",
                getBoolean: () => showResponse,
            },
            reply,
            followUp,
        } as unknown as ChatInputCommandInteraction<CacheType>;

        await searchCommand(interaction);

        expect(reply).toHaveBeenCalledOnce();
        expect(followUp).toHaveBeenCalledOnce();
        expect(reply).toHaveBeenCalledBefore(followUp);
        const messages = [reply.mock.calls[0]?.[0], followUp.mock.calls[0]?.[0]];
        for (const message of messages) {
            if (showResponse) {
                expect(message?.flags).toBeUndefined();
            } else {
                expect(message?.flags).toContain(MessageFlags.Ephemeral);
            }
        }
        expect(followUp.mock.calls[0]?.[0].content).toContain("https://www.youtube.com/");
    },
);
