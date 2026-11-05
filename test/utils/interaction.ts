import { vi } from "vitest";
import { inGuild } from "./inGuild.ts";

export function getInteractionFixture(guildId: string | null) {
    return {
        guildId,
        inGuild,
        reply: vi.fn(),
    };
}
