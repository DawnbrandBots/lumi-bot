import { roleMention } from "discord.js";
import { ADMIN_LFG_ROLE_NO_VALUE } from "../../../commands/admin/constants.ts";

export default function formatRoles(roles: readonly string[] | null | undefined): string {
    return roles?.length ? roles.map((role) => roleMention(role)).join("\n") : ADMIN_LFG_ROLE_NO_VALUE;
}
