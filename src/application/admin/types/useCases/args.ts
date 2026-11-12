import type TReadonlyArgs from "../../../utils/TReadonlyArgs.ts";

type TAdminUseCaseArgs = TReadonlyArgs<{
    addLfgRole: { guildId: string; roleId: string };
    clearLfgChannel: { guildId: string };
    clearLfgRolePingCooldown: { guildId: string };
    getGuildConfig: { guildId: string };
    getLfgRoleConfig: { guildId: string; roleId: string };
    removeLfgRole: { guildId: string; roleId: string };
    setLfgChannel: { guildId: string; channelId: string };
    setLfgRoleLastPingedAt: { guildId: string; roleId: string; date: Date };
    setLfgRolePingCooldown: { guildId: string; minutes: number };
}>;

export default TAdminUseCaseArgs;
