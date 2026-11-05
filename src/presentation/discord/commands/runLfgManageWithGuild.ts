import { type TRunWithGuildArg, runWithGuild } from "../utils/runWithGuild.ts";

export function runLfgManageWithGuild<Interaction, Extras>(
    arg: Omit<TRunWithGuildArg<Interaction, Extras>, "notInGuildMessageEmbeddescription">,
) {
    return runWithGuild<Interaction, Extras>({
        ...arg,
        notInGuildMessageEmbeddescription: "LFG management is only available in servers.",
    });
}
