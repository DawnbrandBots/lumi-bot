import { ComponentType, MessageFlags, subtext, type APIContainerComponent, type BaseMessageOptions } from "discord.js";
import { SEARCH_MAX_INPUT_LENGTH } from "../../../application/search/constants.ts";
import type { TSearchSuccessValue } from "../../../application/search/types.ts";
import { ESearchResultKind } from "../../../application/search/types.ts";
import type { TSearchUseCases } from "../../../application/search/useCases.types.ts";
import type { TSearchEntity, TSearchKind } from "../../../domain/search/types.ts";
import { DISCORD_MESSAGE_POSITIVE_COLOR } from "../constants.ts";
import { createErrorMessage, createNegativeMessage } from "../message.ts";
import { EMessageKind } from "../message.types.ts";
import disciple from "./search/disciple.ts";
import music from "./search/music.ts";
import seasonPass from "./search/seasonPass.ts";
import spell from "./search/spell.ts";
import weapon from "./search/weapon.ts";
import weaponSkill from "./search/weaponSkill.ts";

type TSearchMapperReturnType = { reply: APIContainerComponent["components"]; followUps?: BaseMessageOptions[] };
export type ISearchMapper<Kind extends TSearchKind> = (entity: TSearchEntity<Kind>) => TSearchMapperReturnType;
type ISearchMappers = { [Kind in TSearchKind]: ISearchMapper<Kind> };

const SEARCH_MAPPERS: ISearchMappers = {
    seasonPass,
    disciple,
    weapon,
    weaponSkill,
    spell,
    music,
};

export function mapSearchSuccessValueToMessages<Kind extends TSearchKind>(value: TSearchSuccessValue<Kind>) {
    const { reply, followUps } = SEARCH_MAPPERS[value.kind](value.entity);
    const aliases = value.searchItem.aliases;
    return {
        reply: {
            kind: EMessageKind.POSITIVE,
            flags: [MessageFlags.IsComponentsV2] as const,
            components: [
                {
                    type: ComponentType.Container,
                    accent_color: DISCORD_MESSAGE_POSITIVE_COLOR,
                    components: [
                        ...reply,
                        ...(aliases.length > 1
                            ? [
                                  {
                                      type: ComponentType.Separator,
                                  },
                                  {
                                      type: ComponentType.Collapsible,
                                      items: [
                                          {
                                              label: "Search aliases",
                                              components: [
                                                  {
                                                      type: ComponentType.TextDisplay,
                                                      content: subtext(aliases.join(", ")),
                                                  },
                                              ],
                                          },
                                      ],
                                  },
                              ]
                            : []),
                    ],
                },
            ],
        },
        followUps,
    };
}

function mapSearchResultToMessages(result: Awaited<ReturnType<TSearchUseCases["resolveSearchInput"]>>) {
    switch (result.kind) {
        case ESearchResultKind.SUCCESS: {
            const { reply, followUps } = mapSearchSuccessValueToMessages(result.value);
            return { reply, followUps };
        }
        case ESearchResultKind.INPUT_TOO_LONG:
            return {
                reply: createNegativeMessage({
                    embed: {
                        description: `Input too long. Maximum is ${SEARCH_MAX_INPUT_LENGTH} characters.`,
                    },
                }),
            };
        case ESearchResultKind.NO_RESULT:
            return {
                reply: createNegativeMessage({
                    embed: {
                        description: "Search yielded no result",
                    },
                }),
            };
        case ESearchResultKind.FOUND_BY_ENGINE_BUT_NOT_BY_DB:
            return {
                reply: createErrorMessage({
                    embed: {
                        description: "Result found in search engine but not in database",
                        fields: [
                            { name: "Entity kind", value: result.value.kind, inline: true },
                            { name: "Id", value: result.value.id, inline: true },
                        ],
                    },
                }),
            };
    }
}

export default mapSearchResultToMessages;
