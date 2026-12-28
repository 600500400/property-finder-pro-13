import { describe, expect, test } from "bun:test";

import { formatKc, formatPercent, grossYield, parseAmount, yieldInWords } from "./yield";

const plain = (s: string | null) => (s ?? "").replace(/\u00a0|\u202f/g, " ");

describe("gross yield", () => {
  test("rent × 12 ÷ price: 15 000 Kč and 4 500 000 Kč give 4,0 %", () => {
    const y = grossYield(15000, 4500000);
    expect(y).toBeCloseTo(0.04, 10);
    expect(plain(formatPercent(y!))).toBe("4,0 %");
  });

  test("the calculation is written out with the actual numbers", () => {
    expect(plain(yieldInWords(15000, 4500000))).toBe(
      "15 000 Kč × 12 = 180 000 Kč ročně ÷ 4 500 000 Kč = 4,0 %",
    );
  });

  test("missing or zero figures give no yield instead of a made-up one", () => {
    expect(grossYield(null, 4500000)).toBeNull();
    expect(grossYield(15000, 0)).toBeNull();
    expect(grossYield(0, 4500000)).toBeNull();
    expect(yieldInWords(15000, null)).toBeNull();
  });

  test("amounts are read as typed and shown in Czech format", () => {
    expect(parseAmount("4 500 000 Kč")).toBe(4500000);
    expect(parseAmount("")).toBeNull();
    expect(plain(formatKc(4500000))).toBe("4 500 000 Kč");
  });
});
