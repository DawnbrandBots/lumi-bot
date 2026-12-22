import { expectTypeOf, test } from "vitest";
import type { ECommandKind } from "../../../../../src/composition/presentation/commands/kinds.ts";
import type { TCommandConfigRegistry } from "../../../../../src/composition/presentation/commands/registry.types.ts";

test("the command config registry covers every command kind", () => {
    expectTypeOf<keyof TCommandConfigRegistry>().toEqualTypeOf<ECommandKind>();
});
