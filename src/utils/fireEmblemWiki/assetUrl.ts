/** Returns a formatted Fire Emblem Wiki asset path */
export default function assetUrl(arg: { fileInnerDirectoryName: string; fileName: string }) {
    return `https://cdn.fireemblemwiki.org/${arg.fileInnerDirectoryName[0]}/${arg.fileInnerDirectoryName}/${arg.fileName}`;
}
