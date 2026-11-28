export default function describeRepeatCount(times: number | "Y"): string {
    return `${times} ${times === 1 ? "time" : "times"}`;
}
