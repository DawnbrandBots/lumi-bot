import { EUseCaseResultKind } from "../../useCaseResultKinds.ts";
import { type TAdminUseCaseBase } from "../types.ts";

export const setLfgChannel: TAdminUseCaseBase<"setLfgChannel", "repositories.admin.setLfgChannel"> = async function (
    dependencies,
    arg,
) {
    await dependencies.repositories.admin.setLfgChannel(arg);
    return {
        kind: EUseCaseResultKind.LFG_CHANNEL_SET,
        value: { channel: arg.channelId },
    };
};
