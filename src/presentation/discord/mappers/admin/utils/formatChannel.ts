import { channelMention } from "discord.js";
import { ADMIN_LFG_CHANNEL_NO_VALUE } from "../../../commands/admin/constants.ts";

export default function formatChannel(channel: string | null | undefined): string {
    return channel ? channelMention(channel) : ADMIN_LFG_CHANNEL_NO_VALUE;
}
