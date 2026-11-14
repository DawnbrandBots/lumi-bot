import linksMapper from "../../../presentation/discord/mappers/links.ts";
import type links from "../../../presentation/discord/commands/links.ts";
import runPublicCommand from "../commands/runPublicCommand.ts";

export default function wrapLinksCommand(arg: { readonly command: typeof links; readonly route: readonly string[] }) {
    return runPublicCommand({ command: arg.command, mapOutcomeToMessage: linksMapper });
}
