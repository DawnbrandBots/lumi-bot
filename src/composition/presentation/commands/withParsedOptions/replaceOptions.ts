export default function replaceOptions<Interaction extends { readonly options?: object }, Options extends object>(arg: {
    readonly interaction: Interaction;
    readonly options: Options;
}): Omit<Interaction, "options"> & { readonly options: NonNullable<Interaction["options"]> & Options } {
    const options = new Proxy(arg.interaction.options ?? {}, {
        get(target, property) {
            if (Reflect.has(arg.options, property)) return Reflect.get(arg.options, property);
            const value: unknown = Reflect.get(target, property, target);
            return typeof value === "function" ? (value.bind(target) as unknown) : value;
        },
    });
    return new Proxy(arg.interaction, {
        get(target, property) {
            if (property === "options") return options;
            const value: unknown = Reflect.get(target, property, target);
            return typeof value === "function" ? (value.bind(target) as unknown) : value;
        },
    }) as unknown as Omit<Interaction, "options"> & { readonly options: NonNullable<Interaction["options"]> & Options };
}
