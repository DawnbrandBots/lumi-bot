import { expectTypeOf } from "vitest";
import type { TSearchResult } from "../../../src/application/search/types.ts";
import type { TUseCaseArgs } from "../../../src/application/useCaseArgs.types.ts";
import type { EUseCase } from "../../../src/application/useCaseIds.ts";
import type { TApplicationUseCases } from "../../../src/application/useCases.types.ts";
import type { MaybePromise } from "../../../src/utils/types.ts";

expectTypeOf<keyof TUseCaseArgs>().toEqualTypeOf<EUseCase>();
expectTypeOf<TUseCaseArgs[EUseCase.SEARCH_RESOLVE_SEARCH_INPUT]>().toEqualTypeOf<string>();
expectTypeOf<TUseCaseArgs[EUseCase.ADMIN_SET_LFG_CHANNEL]>().toEqualTypeOf<{
    readonly guildId: string;
    readonly channelId: string;
}>();
expectTypeOf<TApplicationUseCases["search"]["resolveSearchInput"]>().toEqualTypeOf<
    (arg: string) => MaybePromise<TSearchResult>
>();
