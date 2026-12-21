import { createHash } from "node:crypto";

/**
 * Returns the URL of a season's pass banner on the Fire Emblem Wiki given the season pass' name.
 * See https://www.mediawiki.org/wiki/Manual:$wgHashedUploadDirectory.
 */
export default function fireEmblemWikiSeasonPassBannerUrl(seasonPassName: string) {
    const normalizedEpithet = seasonPassName.toLowerCase().replaceAll(" ", "_");
    const fileName = `FESH_season_pass_${normalizedEpithet}.jpg`;
    const fileNameMd5Hash = createHash("md5").update(fileName).digest("hex");
    const fileOuterDirectoryName = fileNameMd5Hash[0];
    const fileInnerDirectoryName = fileNameMd5Hash.slice(0, 2);
    return `https://cdn.fireemblemwiki.org/${fileOuterDirectoryName}/${fileInnerDirectoryName}/${fileName}`;
}
