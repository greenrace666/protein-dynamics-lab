import { describe, expect, it } from "vitest";
import { energy, isValidPath, canPlace } from "@/lib/fold";

describe("HP folding rules", () => {
  it("counts a non-neighbour H–H contact as −1", () => {
    // H P P H folded into a square: residues 0 and 3 touch.
    const path = [
      { x: 0, y: 0 },
      { x: 1, y: 0 },
      { x: 1, y: 1 },
      { x: 0, y: 1 },
    ];
    expect(energy("HPPH", path)).toBe(-1);
  });
  it("does not count chain neighbours", () => {
    expect(
      energy("HH", [
        { x: 0, y: 0 },
        { x: 1, y: 0 },
      ]),
    ).toBe(0);
  });
  it("ignores P residues in contact", () => {
    const path = [
      { x: 0, y: 0 },
      { x: 1, y: 0 },
      { x: 1, y: 1 },
      { x: 0, y: 1 },
    ];
    expect(energy("PHHP", path)).toBe(0);
  });
  it("rejects chains that overlap or jump", () => {
    expect(
      isValidPath([
        { x: 0, y: 0 },
        { x: 1, y: 0 },
        { x: 0, y: 0 },
      ]),
    ).toBe(false);
    expect(
      isValidPath([
        { x: 0, y: 0 },
        { x: 2, y: 0 },
      ]),
    ).toBe(false);
    expect(
      canPlace(
        [
          { x: 0, y: 0 },
          { x: 1, y: 0 },
        ],
        { x: 0, y: 0 },
      ),
    ).toBe(false);
  });
});
