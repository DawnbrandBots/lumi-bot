import type { IBattlePass } from "../game/models/battlePass.types.ts";
import SearchIndexEntry from "./SearchIndexEntry.ts";

export default class BattlePassSearchIndexEntry extends SearchIndexEntry<"battlePass"> {
    private readonly discipleName: string;

    public constructor(
        arg: ConstructorParameters<typeof SearchIndexEntry<"battlePass">>[0] & Pick<IBattlePass, "disciple">,
    ) {
        super(arg);
        this.discipleName = arg.disciple.name;
    }

    public override get displayName(): string {
        return `${this.value} (${this.discipleName})`;
    }
}
