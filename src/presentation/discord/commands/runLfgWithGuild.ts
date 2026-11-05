import { type TRunWithGuildArg, runWithGuild } from "../utils/runWithGuild.ts";

export function runLfgWithGuild<Interaction, Extras>(
    arg: Omit<TRunWithGuildArg<Interaction, Extras>, "notInGuildMessageEmbeddescription">,
) {
    return runWithGuild<Interaction, Extras>({
        ...arg,
        notInGuildMessageEmbeddescription: "LFG is only available in servers.",
    });
}
