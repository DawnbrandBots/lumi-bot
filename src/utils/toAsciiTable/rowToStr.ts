export default function rowToStr(arg: {
    readonly row: (string | number)[];
    readonly rowHeaderPadding: number;
    readonly cellPadding: number;
    readonly omitVerticalSeparator?: boolean;
}) {
    return (
        arg.row[0]?.toString().padEnd(arg.rowHeaderPadding, " ") +
        (arg.omitVerticalSeparator ? "" : "| ") +
        arg.row
            .slice(1)
            .map((n) => `${n}`.padStart(arg.cellPadding, " "))
            .join(" ")
    );
}
