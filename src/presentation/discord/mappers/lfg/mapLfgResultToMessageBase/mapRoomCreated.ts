import type { ELfgResultKind } from "../../../../../application/lfg/types.ts";
import type { TLfgCaseArg } from "../mapLfgResultToMessageBase.types.ts";
import { ButtonStyle, ContainerBuilder, MessageFlags, userMention } from "discord.js";
import { formatJoinButtonId } from "../../../../../presentation/discord/commands/lfg/constants.ts";
import { DISCORD_MESSAGE_POSITIVE_COLOR } from "../../../../../presentation/discord/constants.ts";
import { createPositiveMessage } from "../../../../../presentation/discord/message.ts";
import { EMessageKind } from "../../../../../presentation/discord/message.types.ts";
import formatRoomCode from "../formatRoomCode.ts";

export default function mapRoomCreated(arg: TLfgCaseArg<ELfgResultKind.ROOM_CREATED>) {
    const description =
        arg.callerId === arg.result.value.userId
            ? `${userMention(arg.result.value.userId)} created room ${formatRoomCode(arg.result.value.room.code)}.`
            : `${userMention(arg.callerId)} created room ${formatRoomCode(arg.result.value.room.code)} with ${userMention(arg.result.value.userId)} as owner.`;
    if (arg.isPublic) {
        const result = arg.result;
        return {
            kind: EMessageKind.POSITIVE,
            components: [
                new ContainerBuilder()
                    .setAccentColor(DISCORD_MESSAGE_POSITIVE_COLOR)
                    .addSectionComponents((section) =>
                        section
                            .addTextDisplayComponents((textDisplay) => textDisplay.setContent(description))
                            .setButtonAccessory((button) =>
                                button
                                    .setCustomId(formatJoinButtonId(result.value.room.id))
                                    .setLabel("Join")
                                    .setStyle(ButtonStyle.Primary),
                            ),
                    )
                    .toJSON(),
            ],
            flags: [MessageFlags.IsComponentsV2],
        } as const;
    }
    return createPositiveMessage({
        embed: {
            description,
        },
    });
}
