/**
 * Yields numbers between `start` (inclusive) and `end` (exclusive).
 *
 * Default step of 1.
 */
export default function* range(arg: { start: number; end: number; step?: number }): Generator<number> {
    for (let current = arg.start; current < arg.end; current += arg.step ?? 1) {
        yield current;
    }
}
