import { expect, test } from "vitest";
import replaceOptions from "../../../../../../src/composition/presentation/commands/withParsedOptions/replaceOptions.ts";

test("replaces options without losing methods on the original interaction", () => {
    const interaction = new (class {
        #replyCount = 0;
        readonly options = { getString: () => "original" };

        reply() {
            this.#replyCount += 1;
        }

        get replyCount() {
            return this.#replyCount;
        }
    })();

    const adapted = replaceOptions({ interaction, options: { terms: "parsed" } });
    adapted.reply();

    expect(adapted.options.terms).toBe("parsed");
    expect(adapted.options.getString()).toBe("original");
    expect(interaction.options.getString()).toBe("original");
    expect(interaction.replyCount).toBe(1);
    expect(adapted.replyCount).toBe(1);
});
