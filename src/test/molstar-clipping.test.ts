import { describe, expect, it, vi } from "vitest";

import { reduceClipping, CAMERA_CLIPPING } from "@/components/site/molstar-viewer";

// Minimal structural stand-in; `reduceClipping` only touches plugin.canvas3d.
type TestPlugin = Parameters<typeof reduceClipping>[0];

describe("reduceClipping", () => {
  it("disables far clipping, widens the clip slab and lowers the near-plane floor", () => {
    const setProps = vi.fn();
    const p = { plugin: { canvas3d: { setProps } } } as unknown as TestPlugin;

    reduceClipping(p);

    expect(setProps).toHaveBeenCalledTimes(1);
    expect(setProps).toHaveBeenCalledWith({ cameraClipping: CAMERA_CLIPPING });
    expect(CAMERA_CLIPPING).toEqual({ far: false, minNear: 0.5, radius: 100 });
  });

  it("applies high clipping so active-site zooms keep surrounding chain in frame", () => {
    const setProps = vi.fn();
    const p = { plugin: { canvas3d: { setProps } } } as unknown as TestPlugin;

    reduceClipping(p);

    const arg = setProps.mock.calls[0]?.[0] as { cameraClipping: Record<string, unknown> };
    expect(arg.cameraClipping["radius"]).toBeLessThanOrEqual(100);
  });

  it("is a no-op when the underlying Molstar plugin is not available yet", () => {
    expect(() => reduceClipping({} as TestPlugin)).not.toThrow();
    expect(() => reduceClipping({ plugin: null } as TestPlugin)).not.toThrow();
    expect(() => reduceClipping({ plugin: { canvas3d: null } } as TestPlugin)).not.toThrow();
  });
});
