import helpMapper from "../../../presentation/discord/mappers/help.ts";
import type help from "../../../presentation/discord/commands/help.ts";
import runPublicCommand from "../commands/runPublicCommand.ts";

export default function wrapHelpCommand(arg: { readonly command: typeof help; readonly route: readonly string[] }) {
    return runPublicCommand({ command: arg.command, mapOutcomeToMessage: helpMapper });
}
