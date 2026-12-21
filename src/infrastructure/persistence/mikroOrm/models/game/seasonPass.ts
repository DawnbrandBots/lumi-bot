import { defineEntity, p, raw } from "@mikro-orm/sqlite";
import type { ISeasonPass } from "../../../../../domain/game/models/seasonPass.types.ts";
import { Disciple } from "./disciple.ts";

const SeasonPassSchema = defineEntity({
    name: "SeasonPass",
    properties: {
        // The source id is the primary key and the foreign key to Disciple.
        id: () => p.oneToOne(Disciple).owner().primary().fieldName("id").mapToPk(),
        disciple: () => p.manyToOne(Disciple).formula((columns) => raw("??", [columns.id])),
        nonEpithetName: p.string().nullable(),
        startDate: p.date(),
        durationDays: p.integer(),
        shadowsWebsiteTopicId: p.integer(),
    },
});

export class SeasonPass extends SeasonPassSchema.class implements ISeasonPass {
    public get kind() {
        return "seasonPass" as const;
    }

    public get name() {
        return `${this.nonEpithetName ?? this.disciple.epithet} Season Pass`;
    }
}
SeasonPassSchema.setClass(SeasonPass);
