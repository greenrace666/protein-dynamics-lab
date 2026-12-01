import { describe, expect, it, vi } from "vitest";

import { reduceClipping, REDUCED_CLIPPING } from "@/components/site/molstar-viewer";

// Minimal structural stand-in; `reduceClipping` only touches plugin.canvas3d.
type TestPlugin = Parameters<typeof reduceClipping>[0];

describe("reduceClipping", () => {
  it("disables far clipping and lowers the near-plane floor on the Molstar canvas", () => {
    const setProps = vi.fn();
    const p = { plugin: { canvas3d: { setProps } } } as unknown as TestPlugin;

    reduceClipping(p);

    expect(setProps).toHaveBeenCalledTimes(1);
    expect(setProps).toHaveBeenCalledWith({ cameraClipping: { far: false, minNear: 1 } });
    expect(REDUCED_CLIPPING).toEqual({ far: false, minNear: 1 });
  });

  it("does not touch camera radius, so tour focusing still frames the selection", () => {
    const setProps = vi.fn();
    const p = { plugin: { canvas3d: { setProps } } } as unknown as TestPlugin;

    reduceClipping(p);

    const arg = setProps.mock.calls[0]?.[0] as { cameraClipping: Record<string, unknown> };
    expect(arg.cameraClipping).not.toHaveProperty("radius");
  });

  it("is a no-op when the underlying Molstar plugin is not available yet", () => {
    expect(() => reduceClipping({} as TestPlugin)).not.toThrow();
    expect(() => reduceClipping({ plugin: null } as TestPlugin)).not.toThrow();
    expect(() => reduceClipping({ plugin: { canvas3d: null } } as TestPlugin)).not.toThrow();
  });
});
