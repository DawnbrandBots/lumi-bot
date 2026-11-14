import debug from "debug";
import { userMention, type ClientEvents, type Events } from "discord.js";
import type { TSearchUseCases } from "../../../application/search/useCases.types.ts";
import EHelpCommandResultKind from "../commands/help/resultKinds.ts";
import help from "../mappers/help.ts";
import applicationResult from "../mappers/search/applicationResult.ts";

export type TMessageCreateEventInteraction = ClientEvents[Events.MessageCreate][0];
export type THandleMessageCreate = (interaction: TMessageCreateEventInteraction) => Promise<void>;

// TODO: instead of logging every single message, log only when one handler is called
// also, only log a subset of the info displayed when printing the interaction object
const log = debug(handleMessageCreate.name);

export async function handleMessageCreate(arg: {
    interaction: TMessageCreateEventInteraction;
    resolveSearchInput: TSearchUseCases["resolveSearchInput"];
}) {
    log(arg.interaction);

    if (arg.interaction.author.bot) {
        return;
    }
    const mentionedUsers = arg.interaction.mentions.parsedUsers;
    if (!mentionedUsers.has(arg.interaction.client.user.id)) {
        return;
    }
    const botMention = userMention(arg.interaction.client.user.id);
    // TODO: trim message content?
    if (arg.interaction.content === botMention) {
        await arg.interaction.reply(help({ kind: EHelpCommandResultKind.HELP }));
        return;
    }
    const startingBotMentionAndSpaceStr = botMention + " ";
    if (!arg.interaction.content.startsWith(startingBotMentionAndSpaceStr)) {
        return;
    }
    const input = arg.interaction.content.slice(startingBotMentionAndSpaceStr.length);
    const result = await arg.resolveSearchInput(input);
    const { reply, followUps } = applicationResult({ result });
    await arg.interaction.reply(reply);
    for (const followUp of followUps ?? []) {
        await arg.interaction.reply(followUp);
    }
}
