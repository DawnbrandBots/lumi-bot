import type { TId } from "./base.types.ts";
import type { IDisciple } from "./disciple.types.ts";

export interface ISeasonPass {
    readonly kind: "seasonPass";
    readonly id: TId;
    readonly name: string;
    readonly disciple: Pick<IDisciple, "id" | "name" | "epithet">;
    readonly nonEpithetName?: string | null;
    readonly startDate: string;
    readonly durationDays: number;
    /**
     * shadows.nintendo.com topic page URL id.
     * e.g. 151 in https://shadows.nintendo.com/en-US/topics/151/index.html
     */
    readonly shadowsWebsiteTopicId: number;
}
