import type { ISeasonPass } from "../game/models/seasonPass.types.ts";
import SearchIndexEntry from "./SearchIndexEntry.ts";

export default class SeasonPassSearchIndexEntry extends SearchIndexEntry<"seasonPass"> {
    private readonly discipleName: string;

    public constructor(
        arg: ConstructorParameters<typeof SearchIndexEntry<"seasonPass">>[0] & Pick<ISeasonPass, "disciple">,
    ) {
        super(arg);
        this.discipleName = arg.disciple.name;
    }

    public override get displayName(): string {
        return `${this.value} (${this.discipleName})`;
    }
}
