import type { TSearchKind } from "../../../../domain/search/types.ts";
import type { BattlePass } from "../models/game/battlePass.ts";
import type { Disciple } from "../models/game/disciple.ts";
import type { Music } from "../models/game/music.ts";
import type { Spell } from "../models/game/spell.ts";
import type { Weapon } from "../models/game/weapon.ts";
import type { WeaponSkill } from "../models/game/weaponSkill.ts";

type TSearchableOrmEntity = BattlePass | Disciple | Weapon | WeaponSkill | Spell | Music;
type TSearchOrmEntityMap = { [Entity in TSearchableOrmEntity as Entity["kind"]]: Entity };
export type TSearchOrmEntity<Kind extends TSearchKind> = TSearchOrmEntityMap[Kind];
