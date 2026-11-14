import type { TLfgApplicationResult } from "../types/lfg.types.ts";
import type ELfgCommandResultKind from "./resultKinds.ts";

type TLfgCommandResult =
    | { readonly kind: ELfgCommandResultKind.APPLICATION_RESULT; readonly result: TLfgApplicationResult }
    | { readonly kind: ELfgCommandResultKind.HELP }
    | { readonly kind: ELfgCommandResultKind.LFG_CHANNEL_NOT_FOUND }
    | { readonly kind: ELfgCommandResultKind.LFG_ROLE_CANNOT_BE_EVERYONE }
    | { readonly kind: ELfgCommandResultKind.LFG_ROLE_NOT_CONFIGURED }
    | { readonly kind: ELfgCommandResultKind.LFG_ROLE_NOT_FOUND }
    | {
          readonly kind: ELfgCommandResultKind.LFG_ROLE_ON_COOLDOWN;
          readonly value: { readonly roleId: string; readonly nextPingAt: Date };
      }
    | {
          readonly kind: ELfgCommandResultKind.LFG_ROLE_PINGED;
          readonly value: { readonly channelId: string; readonly roleId: string; readonly userId: string };
      }
    | { readonly kind: ELfgCommandResultKind.NOT_IN_GUILD; readonly scope: "lfg" | "lfgManage" };

export default TLfgCommandResult;
