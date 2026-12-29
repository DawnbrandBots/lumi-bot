import type { EntityManager } from "@mikro-orm/sqlite";
import { ComponentType, MessageFlags, type CacheType, type ChatInputCommandInteraction } from "discord.js";
import { afterAll, beforeAll, describe, expect, test, vi } from "vitest";
import { composeApplication } from "../../../../src/composition/application.ts";
import { composeInfrastructure } from "../../../../src/composition/infrastructure.ts";
import { createSearchEngine } from "../../../../src/composition/infrastructure/search.ts";
import { COMMANDS } from "../../../../src/composition/presentation/commands.ts";
import type { TSearchIndexEntry } from "../../../../src/domain/search/types.ts";
import type { ISearchEngine } from "../../../../src/infrastructure/search/types.ts";
import { SEARCH_TERMS_OPTION_NAME } from "../../../../src/presentation/discord/commands/search/constants.ts";
import type { TBuiltCommandRunHandler } from "../../../../src/presentation/discord/commands/types.ts";
import { UNUSED_DISCORD_CLIENT } from "../../../utils/discord.ts";
import { initTestGameOrm } from "../../../utils/orm.ts";

let orm: Awaited<ReturnType<typeof initTestGameOrm>>;
let em: EntityManager;
let searchEngine: ISearchEngine<TSearchIndexEntry>;
let searchCommand: TBuiltCommandRunHandler;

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
    searchCommand = (interaction) => COMMANDS.search({ useCases }, interaction);
});

afterAll(async () => {
    await orm.close();
});

// TODO: all that setup just to test some spells' descriptions feels wrong now
describe("search command messages", () => {
    test.each([
        { name: "Lyn season pass", showResponse: true, flags: [MessageFlags.IsComponentsV2] },
        {
            name: "Wind of the Plains Season Pass",
            showResponse: false,
            flags: [[MessageFlags.IsComponentsV2], MessageFlags.Ephemeral],
        },
    ])("returns the pass for $name", async ({ name, showResponse, flags }) => {
        const reply = vi.fn();
        const interaction = {
            options: {
                getString: (optionName: string) => (optionName === SEARCH_TERMS_OPTION_NAME ? name : null),
                getBoolean: () => showResponse,
            },
            reply,
        } as unknown as ChatInputCommandInteraction<CacheType>;

        await searchCommand(interaction);

        expect(reply).toHaveBeenCalledExactlyOnceWith(
            expect.objectContaining({
                flags,
                components: [
                    expect.objectContaining({
                        type: ComponentType.Container,
                        components: [
                            {
                                type: ComponentType.TextDisplay,
                                content:
                                    "### [Wind of the Plains Season Pass](https://shadows.nintendo.com/en-US/topics/104/index.html)",
                            },
                            {
                                type: ComponentType.MediaGallery,
                                items: [
                                    {
                                        media: {
                                            url: "https://cdn.fireemblemwiki.org/d/d8/FESH_season_pass_wind_of_the_plains.jpg",
                                        },
                                        description: "Promotional banner for the Wind of the Plains Season Pass",
                                    },
                                ],
                            },
                            {
                                type: ComponentType.TextDisplay,
                                content: "<t:1758780000:f> to <t:1761631140:f> · 33 days\n**Featured disciple**: Lyn",
                            },
                            {
                                type: ComponentType.Separator,
                            },
                            {
                                type: ComponentType.Collapsible,
                                items: [
                                    {
                                        label: "Search aliases",
                                        components: [
                                            {
                                                type: ComponentType.TextDisplay,
                                                content: "-# Lyn Season Pass, Wind of the Plains Season Pass",
                                            },
                                        ],
                                    },
                                ],
                            },
                        ],
                    }),
                ],
            }),
        );
    });

    test.each([
        ["Elfire", "plain damage"],
        ["Dark Tetrafire", "countdown before damage"],
        ["Self Mend", "single-tile self heal"],
        ["Self Cross Shield", "area self-targeted status"],
        ["Crossedge Boost EX", "stat effect only for"],
        ["Trinity Shield Edge EX", "shared status intro"],
        ["Trilemma Thunder + Stone", "sets color affinity without scaling"],
        ["Cross Minion Guard + Stone", "Moon Room restriction"],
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
            options: {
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
