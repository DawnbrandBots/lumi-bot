import type { TAdminGuildConfig } from "../../../src/application/admin/types.ts";
import type { EUseCaseResultKind } from "../../../src/application/useCaseResultKinds.ts";
import type { TUseCaseResultOfKind, TUseCaseResults } from "../../../src/application/useCaseResults.types.ts";
import { expectTypeOf } from "vitest";
import type { TSearchResult, TSearchSuccessValue } from "../../../src/application/search/types.ts";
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

expectTypeOf<keyof TUseCaseResults>().toEqualTypeOf<EUseCase>();
expectTypeOf<TUseCaseResultOfKind<EUseCaseResultKind.LFG_ROLE_NOT_FOUND>>().toEqualTypeOf<{
    readonly kind: EUseCaseResultKind.LFG_ROLE_NOT_FOUND;
}>();
expectTypeOf<TUseCaseResultOfKind<EUseCaseResultKind.LFG_ROLE_CONFIG_NOT_FOUND>>().toEqualTypeOf<{
    readonly kind: EUseCaseResultKind.LFG_ROLE_CONFIG_NOT_FOUND;
    readonly value: { readonly role: string };
}>();
expectTypeOf<
    TUseCaseResultOfKind<EUseCaseResultKind.LFG_GET_CONFIG>["value"]
>().toEqualTypeOf<TAdminGuildConfig | null>();
expectTypeOf<TUseCaseResultOfKind<EUseCaseResultKind.SEARCH_SUCCESS, "music">["value"]>().toEqualTypeOf<
    TSearchSuccessValue<"music">
>();
