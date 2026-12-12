import { MessageFlags, MessageFlagsBitField, type InteractionReplyOptions } from "discord.js";

export default function withVisibility(arg: {
    readonly message: InteractionReplyOptions;
    readonly ephemeral: boolean;
}): InteractionReplyOptions {
    // Reply flags are a runtime subset of message flags. Discord's BitField types are invariant.
    const flags = new MessageFlagsBitField(arg.message.flags as ConstructorParameters<typeof MessageFlagsBitField>[0]);
    if (flags.has(MessageFlags.Ephemeral) === arg.ephemeral) {
        return arg.message;
    }
    if (!arg.ephemeral) {
        return { ...arg.message, flags: flags.remove(MessageFlags.Ephemeral).bitfield || undefined };
    }
    return {
        ...arg.message,
        flags: arg.message.flags === undefined ? [MessageFlags.Ephemeral] : [arg.message.flags, MessageFlags.Ephemeral],
    };
}
