/** Mirrors Discord's guild check while preserving the fields of a partial test interaction. */
export function inGuild<Interaction extends { readonly guildId: string | null }>(
    this: Interaction,
): this is Interaction & { readonly guildId: string } {
    return this.guildId !== null;
}
