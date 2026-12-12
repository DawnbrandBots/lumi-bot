import { ADMIN_ACTION_ADD, ADMIN_ACTION_REMOVE } from "../../../presentation/discord/commands/admin/constants.ts";
import type { TInputAtRoute } from "../commandDefinitions.ts";
import { EAdminRouteKind } from "./adminRouteKind.ts";

type TRoleInput = TInputAtRoute<readonly ["admin", "lfg", "role"]>;
type TRoleOptions = TRoleInput["options"];

const hasRole = (
    options: TRoleOptions,
): options is TRoleOptions & { readonly role: NonNullable<TRoleOptions["role"]> } => options.role !== null;

export default function routeLfgRole(input: TRoleInput) {
    const action = input.options.action;
    if (action !== null && action !== ADMIN_ACTION_ADD && action !== ADMIN_ACTION_REMOVE) {
        return { ...input, kind: EAdminRouteKind.INVALID_ACTION } as const;
    }
    if (!hasRole(input.options)) {
        if (action === null) {
            return { ...input, kind: EAdminRouteKind.HELP } as const;
        }
        return { ...input, kind: EAdminRouteKind.MISSING_VALUE } as const;
    }
    if (action === ADMIN_ACTION_ADD) {
        return { ...input, options: input.options, kind: EAdminRouteKind.ADD } as const;
    }
    if (action === ADMIN_ACTION_REMOVE) {
        return { ...input, options: input.options, kind: EAdminRouteKind.REMOVE } as const;
    }
    return { ...input, kind: EAdminRouteKind.INVALID_OPTIONS } as const;
}
