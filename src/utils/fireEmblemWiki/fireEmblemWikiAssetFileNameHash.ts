import { createHash } from "node:crypto";

/**
 * Returns the hash used as part of a Fire Emblem Wiki asset path given the asset file's name.
 * See https://www.mediawiki.org/wiki/Manual:$wgHashedUploadDirectory.
 */
export default function fireEmblemWikiAssetFileNameHash(assetFileName: string) {
    return createHash("md5").update(assetFileName).digest("hex");
}
