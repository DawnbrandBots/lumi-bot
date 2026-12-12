import { EUseCaseResultKind } from "../../useCaseResultKinds.ts";
import { type TLfgUseCaseBase } from "../types.ts";

const pingRole: TLfgUseCaseBase<
    "pingRole",
    | "repositories.admin.getGuildConfig"
    | "repositories.admin.getLfgRole"
    | "repositories.admin.setLfgRoleLastPingedAt"
    | "discord"
> = async (dependencies, arg) => {
    const config = await dependencies.repositories.admin.getGuildConfig(arg);
    if (
        !config?.lfgChannel ||
        !(await dependencies.discord.isGuildTextChannel({
            guildId: arg.guildId,
            channelId: config.lfgChannel,
        }))
    ) {
        return { kind: EUseCaseResultKind.LFG_CHANNEL_NOT_FOUND };
    }

    if (arg.roleId === arg.guildId) {
        return { kind: EUseCaseResultKind.LFG_ROLE_CANNOT_BE_EVERYONE };
    }

    const role = await dependencies.repositories.admin.getLfgRole(arg);
    if (!role) {
        return { kind: EUseCaseResultKind.LFG_ROLE_NOT_CONFIGURED };
    }
    if (!(await dependencies.discord.roleExists(arg))) {
        return { kind: EUseCaseResultKind.LFG_ROLE_NOT_FOUND };
    }

    const now = new Date();
    if (role.lastPingedAt) {
        const cooldownMs = (config.lfgRolePingCooldownMinutes ?? 0) * 60_000;
        const nextPingAt = new Date(new Date(role.lastPingedAt).getTime() + cooldownMs);
        if (now < nextPingAt) {
            return { kind: EUseCaseResultKind.LFG_ROLE_ON_COOLDOWN, value: { roleId: arg.roleId, nextPingAt } };
        }
    }

    await dependencies.repositories.admin.setLfgRoleLastPingedAt({
        guildId: arg.guildId,
        roleId: arg.roleId,
        date: now,
    });
    return {
        kind: EUseCaseResultKind.LFG_ROLE_PING_COOLDOWN_UPDATED,
        value: { channelId: config.lfgChannel, roleId: arg.roleId, userId: arg.userId },
    };
};

export default pingRole;
