import type { EntityManager } from "@mikro-orm/sqlite";
import { afterAll, beforeAll, describe, expect, test } from "vitest";
import application from "../../../src/composition/application.ts";
import infrastructure from "../../../src/composition/infrastructure.ts";
import { createSearchEngine } from "../../../src/composition/infrastructure/search.ts";
import { COMMANDS } from "../../../src/composition/presentation/commands.ts";
import planSearchResponse from "../../../src/composition/presentation/commands/runSearchCommand/planSearchResponse.ts";
import withVisibility from "../../../src/presentation/discord/responders/executeResponsePlan/withVisibility.ts";
import type { TSearchIndexEntry } from "../../../src/domain/search/types.ts";
import type { ISearchEngine } from "../../../src/infrastructure/search/types.ts";
import { initTestGameOrm } from "../../utils/orm.ts";

let orm: Awaited<ReturnType<typeof initTestGameOrm>>;
let em: EntityManager;
let searchEngine: ISearchEngine<TSearchIndexEntry>;
let searchCommand: (interaction: Parameters<typeof COMMANDS.search>[1]) => ReturnType<typeof COMMANDS.search>;

beforeAll(async () => {
    orm = await initTestGameOrm();
    em = orm.em.fork({ useContext: true });
    searchEngine = await createSearchEngine({ em });
    const { queries, repositories, withinTransaction } = infrastructure({ em, searchEngine });
    const { useCases } = application({ queries, repositories, useCaseMiddleware: withinTransaction });
    searchCommand = (interaction) => COMMANDS.search({ useCases }, interaction);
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
        const result = await searchCommand({ options: { terms: name, show_response: true } });
        const plan = planSearchResponse(result);

        expect(plan.followUps).toBeUndefined();
        expect(withVisibility(plan.reply)).toMatchSnapshot();
    });
});
