import type { TAdminCommandOutcome } from "../../commands/admin/outcome.types.ts";
import admin from "../../mappers/admin.ts";
import type { TResponsePlan } from "../types.ts";

export default function planAdminResponse(arg: { readonly outcome: TAdminCommandOutcome }): TResponsePlan {
    return { replies: [admin(arg.outcome)] };
}
