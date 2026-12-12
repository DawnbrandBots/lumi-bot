import { ADMIN_ACTION_CLEAR, ADMIN_ACTION_SET } from "../../../presentation/discord/commands/admin/constants.ts";
import type { TInputAtRoute } from "../commandDefinitions.ts";
import { EAdminRouteKind } from "./adminRouteKind.ts";

type TCooldownInput = TInputAtRoute<readonly ["admin", "lfg", "role-ping-cooldown"]>;
type TCooldownOptions = TCooldownInput["options"];

const hasMinutes = (options: TCooldownOptions): options is TCooldownOptions & { readonly minutes: number } =>
    options.minutes !== null;
const hasNoMinutes = (options: TCooldownOptions): options is TCooldownOptions & { readonly minutes: null } =>
    options.minutes === null;

export default function routeLfgRolePingCooldown(input: TCooldownInput) {
    const action = input.options.action;
    if (action !== null && action !== ADMIN_ACTION_SET && action !== ADMIN_ACTION_CLEAR) {
        return { ...input, kind: EAdminRouteKind.INVALID_ACTION } as const;
    }
    if (hasNoMinutes(input.options)) {
        if (action === null) {
            return { ...input, kind: EAdminRouteKind.HELP } as const;
        }
        if (action === ADMIN_ACTION_CLEAR) {
            return { ...input, options: input.options, kind: EAdminRouteKind.CLEAR } as const;
        }
        return { ...input, kind: EAdminRouteKind.MISSING_VALUE } as const;
    }
    if (action === ADMIN_ACTION_SET && hasMinutes(input.options)) {
        return { ...input, options: input.options, kind: EAdminRouteKind.SET } as const;
    }
    return { ...input, kind: EAdminRouteKind.INVALID_OPTIONS } as const;
}
