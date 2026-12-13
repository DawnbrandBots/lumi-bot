import composeDiscord from "../../src/composition/infrastructure/composeDiscord.ts";

// TODO: awful workaround given the current state of tests in this repository,
// until I actually get to fixing them.
export const UNUSED_DISCORD_CLIENT = {
    channels: { fetch: () => Promise.reject<never>(new Error("Unexpected Discord channel lookup")) },
    guilds: { fetch: () => Promise.reject<never>(new Error("Unexpected Discord guild lookup")) },
} satisfies Parameters<typeof composeDiscord>[0];

export const UNUSED_DISCORD = composeDiscord(UNUSED_DISCORD_CLIENT);
