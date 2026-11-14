import { italic } from "discord.js";
import { ESpellRole, type ISpell } from "../../../../../../../../domain/game/models/spell.types.ts";

const SPELL_UNLOCK_INDEX_STRS = ["1st", "2nd", "3rd"];
const SPELL_ROLE_STR = { LIGHT: "Light", SHADOW: "Shadow" };

export default function formatDiscipleSpellUnlock(spell: Pick<ISpell, "id" | "disciple" | "role">): string {
    if (!spell.disciple) {
        return italic("Spell not associated to any disciple");
    }

    const spellIndex = [...spell.disciple.spells].findIndex((s) => s.id === spell.id);
    const spellUnlockIndexStr = SPELL_UNLOCK_INDEX_STRS[spellIndex - 1];
    const roleStr =
        spell.role === ESpellRole.EX
            ? "EX"
            : `${spellUnlockIndexStr ? `${spellUnlockIndexStr} ` : ""}unlockable spell, ${SPELL_ROLE_STR[spell.role]} side`;
    return `${spell.disciple.name}'s ${roleStr}`;
}
