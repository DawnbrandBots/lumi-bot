import { roleMention, time } from "discord.js";
import type { LfgRoleStatus } from "../../status.types.ts";

export default function formatLfgRoleStatus(arg: { lfgRole: LfgRoleStatus; cooldownMs: number; now: Date }) {
    const pingableAt = arg.lfgRole.lastPingedAt
        ? new Date(new Date(arg.lfgRole.lastPingedAt).getTime() + arg.cooldownMs)
        : null;
    const cooldownStatus =
        pingableAt && pingableAt.getTime() > arg.now.getTime()
            ? `pingable on ${time(pingableAt)}`
            : "pingable immediately";

    return `${roleMention(arg.lfgRole.role)} (${cooldownStatus})`;
}
