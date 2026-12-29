import {
    bold,
    codeBlock,
    ComponentType,
    heading,
    HeadingLevel,
    italic,
    type APITextDisplayComponent,
} from "discord.js";
import type { ERoomKind } from "../../../../domain/game/models/room.types.ts";
import {
    ESpellCastKind,
    ESpellDraggingModeKind,
    ESpellRole,
    type ISpell,
    type TSpellCast,
} from "../../../../domain/game/models/spell.types.ts";
import AssetKind from "../../../../utils/fireEmblemWiki/assetKind.ts";
import range from "../../../../utils/range.ts";
import { toAsciiTable } from "../../../../utils/table.ts";
import type { ISearchMapper } from "../search.ts";
import { describeSpellEffects, formatSpellCooldown } from "./spellEffectDescriptions.ts";
import spellEffectValues, { type ISpellEffectValueWithToLevel } from "./spellEffectValues.ts";
import ASSET_URL_FORMATTERS from "./utils/assetUrlFormatters.ts";

function formatSpellTargeting(cast: TSpellCast) {
    if (cast.kind === ESpellCastKind.NORMAL) {
        return {
            shape: `targets ${cast.shape.name}`,
            draggingMode: cast.draggingMode === ESpellDraggingModeKind.SELF ? "self-targeting" : undefined,
        };
    }

    const lightSelf = cast.light.draggingMode === ESpellDraggingModeKind.SELF;
    const shadowSelf = cast.shadow.draggingMode === ESpellDraggingModeKind.SELF;
    return {
        shape:
            cast.light.shape.id === cast.shadow.shape.id
                ? `targets ${cast.light.shape.name}`
                : `targets ${cast.light.shape.name} (Light form), ${cast.shadow.shape.name} (Shadow form)`,
        draggingMode:
            lightSelf === shadowSelf
                ? lightSelf
                    ? "self-targeting"
                    : undefined
                : `self-targeting (${lightSelf ? "light" : "shadow"} form only)`,
    };
}

function formatInnerTableRows(arg: {
    values: ISpellEffectValueWithToLevel[][];
    levelsRow: number[];
    indexFormat: (index: number) => string;
}) {
    return arg.values.flatMap((values, index) => {
        return values.map((value, valueIndex) => [
            valueIndex === 0 ? arg.indexFormat(index + 1) : "",
            ...arg.levelsRow.map((level, index) => (!value.scalesWithLevel && index > 0 ? "." : value.toLevel(level))),
        ]);
    });
}

function getSpellEffectValues(cast: TSpellCast) {
    return cast.kind === ESpellCastKind.NORMAL
        ? { kind: cast.kind, effects: cast.effects.map(spellEffectValues) }
        : {
              kind: cast.kind,
              light: cast.light.effects.map(spellEffectValues),
              shadow: cast.shadow.effects.map(spellEffectValues),
          };
}

function formatSpellValues({ spell, values }: { spell: ISpell; values: ReturnType<typeof getSpellEffectValues> }) {
    const innerTable = (rangeArg: { start: number; end: number }) => {
        const levelsRow = Array.from(range(rangeArg));
        const rows =
            values.kind === ESpellCastKind.NORMAL
                ? formatInnerTableRows({
                      values: values.effects,
                      levelsRow,
                      indexFormat: (index) => `${index}.`,
                  })
                : [
                      ...formatInnerTableRows({
                          values: values.light,
                          levelsRow,
                          indexFormat: (index) => `L${index}`,
                      }),
                      ...formatInnerTableRows({
                          values: values.shadow,
                          levelsRow,
                          indexFormat: (index) => `S${index}`,
                      }),
                  ];
        const data = [["", ...levelsRow], ...rows];
        return toAsciiTable({ data, cellPadding: 3, omitVerticalSeparator: true });
    };

    return spell.disciple
        ? [codeBlock(innerTable({ start: 1, end: 7 })), codeBlock(innerTable({ start: 7, end: 13 }))]
        : [codeBlock(innerTable({ start: 1, end: 2 }))];
}

const SPELL_UNLOCK_INDEX_STRS = ["1st", "2nd", "3rd"];
const SPELL_ROLE_STR = {
    LIGHT: "Light",
    SHADOW: "Shadow",
};
const ROOM_NAMES = {
    SUN: "Sun Room",
    MOON: "Moon Room",
} as const satisfies Record<keyof typeof ERoomKind, string>;

function formatDiscipleSpellUnlock(spell: Pick<ISpell, "id" | "disciple" | "role">): string {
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

const spell: ISearchMapper<"spell"> = (spell) => {
    const targeting = formatSpellTargeting(spell.cast);
    const propertiesStr = [
        `${spell.uses ? (spell.uses === 1 ? "Single use" : `${spell.uses} uses`) : "Infinite uses"}`,
        formatSpellCooldown({ cast: spell.cast, inline: false }),
        targeting.shape,
        spell.onlyFor ? `only for ${spell.onlyFor.name} units` : undefined,
        spell.onlyInRoom ? `only in ${ROOM_NAMES[spell.onlyInRoom]}` : undefined,
        targeting.draggingMode,
    ]
        .filter(Boolean)
        .join(", ");

    const description = [formatDiscipleSpellUnlock(spell), propertiesStr].filter(Boolean).join("\n");

    const values = getSpellEffectValues(spell.cast);
    const valuesTables =
        (values.kind === ESpellCastKind.FORM_BASED
            ? values.light.some((valuesSubArray) => valuesSubArray.length) ||
              values.shadow.some((valuesSubArray) => valuesSubArray.length)
            : values.effects.some((valuesSubArray) => valuesSubArray.length)) && formatSpellValues({ spell, values });
    const effectsStr = describeSpellEffects(spell);

    return {
        reply: [
            {
                type: ComponentType.Section,
                components: [
                    { type: ComponentType.TextDisplay, content: heading(spell.name, HeadingLevel.Three) },
                    { type: ComponentType.TextDisplay, content: description },
                ],
                accessory: {
                    type: ComponentType.Thumbnail,
                    media: { url: ASSET_URL_FORMATTERS[AssetKind.SPELL_ICON](spell.name) },
                },
            },
            { type: ComponentType.TextDisplay, content: `${bold("Effects")}\n${effectsStr}` },
            ...(valuesTables
                ? [
                      {
                          type: ComponentType.TextDisplay,
                          content: bold("Effects' values by level"),
                      } satisfies APITextDisplayComponent,
                      ...valuesTables.map((content): APITextDisplayComponent => ({
                          type: ComponentType.TextDisplay,
                          content,
                      })),
                  ]
                : []),
        ],
    };
};

export default spell;
