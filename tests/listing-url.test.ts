import { describe, it, expect } from "vitest";
import { normalizeListingUrl } from "../src/lib/scanner/listing-url";

describe("normalizeListingUrl", () => {
  it("repairs broken Sreality flat disposition slugs (hyphen -> plus)", () => {
    expect(
      normalizeListingUrl("https://www.sreality.cz/detail/prodej/byt/2-kk/praha-liben/3620081740"),
    ).toBe("https://www.sreality.cz/detail/prodej/byt/2+kk/praha-liben/3620081740");

    expect(
      normalizeListingUrl("https://www.sreality.cz/detail/pronajem/byt/3-1/brno-stred/123456789"),
    ).toBe("https://www.sreality.cz/detail/pronajem/byt/3+1/brno-stred/123456789");

    expect(
      normalizeListingUrl("https://www.sreality.cz/detail/prodej/byt/5-kk/praha-smichov/3233276748"),
    ).toBe("https://www.sreality.cz/detail/prodej/byt/5+kk/praha-smichov/3233276748");
  });

  it("keeps valid Sreality flat slugs untouched", () => {
    const valid = [
      "https://www.sreality.cz/detail/prodej/byt/2+kk/praha-liben/3620081740",
      "https://www.sreality.cz/detail/prodej/byt/6-a-vice/harrachov-novy-svet/3246822220",
      "https://www.sreality.cz/detail/prodej/byt/atypicky/praha-vinohrady/111222333",
      "https://www.sreality.cz/detail/prodej/byt/pokoj/ostrava/444555666",
    ];
    for (const u of valid) {
      expect(normalizeListingUrl(u)).toBe(u);
    }
  });

  it("repairs broken Sreality house subtype slugs like pamatka-jine", () => {
    expect(
      normalizeListingUrl("https://www.sreality.cz/detail/prodej/dum/pamatka-jine/brandys/1776144460"),
    ).toBe("https://www.sreality.cz/detail/prodej/dum/pamatka/brandys/1776144460");

    expect(
      normalizeListingUrl("https://www.sreality.cz/detail/prodej/dum/neznamy-typ/praha/999888777"),
    ).toBe("https://www.sreality.cz/detail/prodej/dum/rodinny/praha/999888777");
  });

  it("leaves valid Sreality house slugs and other portals unchanged", () => {
    const valid = [
      "https://www.sreality.cz/detail/prodej/dum/rodinny/stechovice/2884587596",
      "https://www.sreality.cz/detail/prodej/dum/zemedelska-usedlost/ustek/1684587340",
      "https://reality.bazos.cz/inzerat/228185029/byt-2-kk.php",
      "https://www.bezrealitky.cz/nemovitosti-byty-domy/1102571-nabidka-prodej-bytu",
      "https://reality.idnes.cz/detail/prodej/byt/praha/abc123/",
    ];
    for (const u of valid) {
      expect(normalizeListingUrl(u)).toBe(u);
    }
  });
});
