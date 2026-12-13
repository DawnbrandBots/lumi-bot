import type { Integer } from "type-fest";

export type MaybePromise<T> = T | PromiseLike<T>;
export type ThisGuardType<F extends () => this is unknown> = F extends () => this is infer R ? R : never;
export type Parameter<F extends (...args: never[]) => unknown, I extends number = 0> =
    Integer<I> extends never ? never : Parameters<F>[I];
