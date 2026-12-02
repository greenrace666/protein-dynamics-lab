import { describe, expect, it, vi } from "vitest";

import {
  reduceClipping,
  CAMERA_CLIPPING,
  labelScreenOffsets,
} from "@/components/site/molstar-viewer";

// Minimal structural stand-in; `reduceClipping` only touches plugin.canvas3d.
type TestPlugin = Parameters<typeof reduceClipping>[0];

describe("reduceClipping", () => {
  it("disables far clipping, widens the clip slab and lowers the near-plane floor", () => {
    const setProps = vi.fn();
    const p = { plugin: { canvas3d: { setProps } } } as unknown as TestPlugin;

    reduceClipping(p);

    expect(setProps).toHaveBeenCalledTimes(1);
    expect(setProps).toHaveBeenCalledWith({ cameraClipping: CAMERA_CLIPPING });
    expect(CAMERA_CLIPPING).toEqual({ far: false, minNear: 0.5, radius: 45 });
  });

  it("increases clipping so active-site zooms keep surrounding chain in frame", () => {
    const setProps = vi.fn();
    const p = { plugin: { canvas3d: { setProps } } } as unknown as TestPlugin;

    reduceClipping(p);

    const arg = setProps.mock.calls[0]?.[0] as { cameraClipping: Record<string, unknown> };
    expect(arg.cameraClipping["radius"]).toBeLessThan(100);
  });

  it("is a no-op when the underlying Molstar plugin is not available yet", () => {
    expect(() => reduceClipping({} as TestPlugin)).not.toThrow();
    expect(() => reduceClipping({ plugin: null } as TestPlugin)).not.toThrow();
    expect(() => reduceClipping({ plugin: { canvas3d: null } } as TestPlugin)).not.toThrow();
  });
});

describe("labelScreenOffsets", () => {
  it("returns one offset per label", () => {
    expect(labelScreenOffsets(0)).toEqual([]);
    expect(labelScreenOffsets(1)).toHaveLength(1);
    expect(labelScreenOffsets(4)).toHaveLength(4);
  });

  it("places callouts above the residue and fans them left and right", () => {
    const [single] = labelScreenOffsets(1);
    expect(single![1]).toBeLessThan(0);
    expect(single![0]).toBe(0);

    const [a, b, c, d] = labelScreenOffsets(4);
    expect(a![0]).toBeLessThan(0);
    expect(b![0]).toBeGreaterThan(0);
    expect(c![0]).toBeLessThan(0);
    expect(d![0]).toBeGreaterThan(0);
    expect(c![1]).toBeLessThan(a![1]);
    expect(d![1]).toBeLessThan(b![1]);
  });
});
