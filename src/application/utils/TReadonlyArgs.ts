type TReadonlyArgs<Args> = { readonly [Name in keyof Args]: Readonly<Args[Name]> };

export default TReadonlyArgs;
