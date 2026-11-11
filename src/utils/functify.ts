/** Returns a typed lookup function that preserves the relationship between each key and its value. */
export default function functify<const Map extends object>(map: Map) {
    return <Key extends keyof Map>(key: Key): Map[Key] => map[key];
}
