import { defineEntity, p, raw } from "@mikro-orm/sqlite";
import type { IBattlePass } from "../../../../../domain/game/models/battlePass.types.ts";
import { Disciple } from "./disciple.ts";

const BattlePassSchema = defineEntity({
    name: "BattlePass",
    properties: {
        // The source id is the primary key and the foreign key to Disciple.
        id: () => p.oneToOne(Disciple).owner().primary().fieldName("id").mapToPk(),
        disciple: () => p.manyToOne(Disciple).formula((columns) => raw("??", [columns.id])),
        startDate: p.date(),
        durationDays: p.integer(),
        shadowsWebsiteTopicId: p.integer(),
    },
});

export class BattlePass extends BattlePassSchema.class implements IBattlePass {
    public get kind() {
        return "battlePass" as const;
    }

    public get name() {
        return `${this.disciple.epithet} Season Pass`;
    }
}
BattlePassSchema.setClass(BattlePass);
