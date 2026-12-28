/**
 * Official Sreality category_sub_cb ID → canonical URL subtype slug.
 * Using an unknown slug (e.g. "2-kk" instead of "2+kk" or "pamatka-jine"
 * instead of "pamatka") makes Sreality return HTTP 404.
 */
export const SREALITY_SUB_SLUG_BY_ID: Record<number, string> = {
  // Byty (category_main_cb = 1)
  2: "1+kk",
  3: "1+1",
  4: "2+kk",
  5: "2+1",
  6: "3+kk",
  7: "3+1",
  8: "4+kk",
  9: "4+1",
  10: "5+kk",
  11: "5+1",
  12: "6-a-vice",
  16: "atypicky",
  47: "pokoj",
  // Domy (category_main_cb = 2)
  33: "chata",
  35: "pamatka",
  37: "rodinny",
  39: "vila",
  40: "na-klic",
  43: "chalupa",
  44: "zemedelska-usedlost",
  54: "vicegeneracni",
  // Ostatni (category_main_cb = 5)
  34: "garaz",
  52: "garazove-stani",
};

const VALID_SREALITY_FLAT_SUBS = new Set([
  "1+kk", "1+1", "2+kk", "2+1", "3+kk", "3+1", "4+kk", "4+1",
  "5+kk", "5+1", "6-a-vice", "atypicky", "pokoj",
]);

const VALID_SREALITY_HOUSE_SUBS = new Set([
  "rodinny", "vila", "chalupa", "chata", "pamatka",
  "na-klic", "zemedelska-usedlost", "vicegeneracni",
]);

/**
 * Repairs known broken listing URLs (including legacy rows already stored in DB).
 *
 * Previously `slugify()` stripped `+` from Sreality flat dispositions (`2+kk` → `2-kk`)
 * and converted `Památka/jiné` to `pamatka-jine`, both of which 404 on sreality.cz.
 * Any valid Sreality subtype slug for the same main category 301-redirects to the
 * canonical detail page by hash_id.
 */
export function normalizeListingUrl(url: string): string {
  if (!url) return url;
  const m = url.match(
    /^(https?:\/\/(?:www\.)?sreality\.cz\/detail\/(prodej|pronajem)\/(byt|dum)\/)([^/]+)(\/[^/]+\/\d+(?:[/?#].*)?)$/i,
  );
  if (!m) return url;

  const [, prefix, , mainRaw, subRaw, suffix] = m;
  const main = mainRaw.toLowerCase();
  const sub = subRaw.toLowerCase();

  if (main === "byt") {
    if (VALID_SREALITY_FLAT_SUBS.has(sub)) return url;
    const brokenDisp = sub.match(/^(\d)-(kk|\d)$/);
    if (brokenDisp) {
      return `${prefix}${brokenDisp[1]}+${brokenDisp[2]}${suffix}`;
    }
    return `${prefix}1+kk${suffix}`;
  }

  if (main === "dum") {
    if (VALID_SREALITY_HOUSE_SUBS.has(sub)) return url;
    if (sub.startsWith("pamatka")) {
      return `${prefix}pamatka${suffix}`;
    }
    return `${prefix}rodinny${suffix}`;
  }

  return url;
}
