import type { ButtonInteraction } from "discord.js";
import type { PickDeep } from "type-fest";
import type { TApplicationUseCases } from "../../../application/useCases.types.ts";
import ELfgCommandResultKind from "../../../presentation/discord/commands/lfg/resultKinds.ts";
import executeResponsePlan from "../../../presentation/discord/responders/executeResponsePlan.ts";
import planLfgResponse from "../../../presentation/discord/responders/planLfgResponse.ts";

export default async function joinLfgRoom(arg: {
    readonly interaction: ButtonInteraction & { readonly guildId: string };
    readonly roomId: string;
    readonly useCases: PickDeep<TApplicationUseCases, "lfg.movePlayerToRoomById" | "admin.getGuildConfig">;
}): Promise<void> {
    const result = await arg.useCases.lfg.movePlayerToRoomById({
        guildId: arg.interaction.guildId,
        user: arg.interaction.user,
        roomId: arg.roomId,
    });
    const { value: guildConfig } = await arg.useCases.admin.getGuildConfig({ guildId: arg.interaction.guildId });
    const plan = planLfgResponse({
        guildConfig,
        interaction: arg.interaction,
        result: { kind: ELfgCommandResultKind.APPLICATION_RESULT, result },
    });
    await executeResponsePlan({ interaction: arg.interaction, plan });
}
