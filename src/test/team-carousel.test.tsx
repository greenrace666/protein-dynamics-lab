import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ children, ...props }: { children: React.ReactNode }) => <a {...props}>{children}</a>,
}));

vi.mock("@/components/site/reveal", () => ({
  SectionTitle: ({ title }: { title: string }) => <h2>{title}</h2>,
}));

import { TeamCarousel } from "@/components/site/team-carousel";

let rafQueue = new Map<number, FrameRequestCallback>();
let rafId = 0;
let now = 0;

function stubRaf() {
  rafQueue = new Map();
  rafId = 0;
  now = 0;
  vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
    const id = ++rafId;
    rafQueue.set(id, cb);
    return id;
  });
  vi.stubGlobal("cancelAnimationFrame", (id: number) => {
    rafQueue.delete(id);
  });
}

function runFrames(n: number, dtMs = 16) {
  for (let i = 0; i < n; i++) {
    const cbs = [...rafQueue.values()];
    rafQueue.clear();
    now += dtMs;
    for (const cb of cbs) cb(now);
  }
}

function mockLayout() {
  vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(300);
  vi.spyOn(Element.prototype, "scrollWidth", "get").mockReturnValue(1000);
  vi.spyOn(Element.prototype, "clientWidth", "get").mockReturnValue(300);
}

describe("TeamCarousel continuous marquee", () => {
  beforeEach(() => {
    stubRaf();
    mockLayout();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("renders without IntersectionObserver and duplicates cards for a seamless loop", () => {
    expect(typeof IntersectionObserver).toBe("undefined");

    const { container } = render(<TeamCarousel />);
    expect(screen.getByText("The people behind the simulations")).toBeInTheDocument();

    const track = container.querySelector("[data-lenis-prevent]") as HTMLElement;
    expect(track.className).not.toContain("snap-mandatory");

    const originals = track.querySelectorAll("a[aria-hidden='true']");
    expect(originals.length).toBeGreaterThan(0);
    originals.forEach((el) => expect(el.getAttribute("tabindex")).toBe("-1"));
  });

  it("uses requestAnimationFrame continuously, not setInterval", () => {
    const setIntervalSpy = vi.spyOn(window, "setInterval");
    render(<TeamCarousel />);
    act(() => runFrames(10));
    expect(setIntervalSpy).not.toHaveBeenCalled();
    expect(rafQueue.size).toBe(1);
  });

  it("scrolls continuously and loops seamlessly (scrollLeft stays bounded)", () => {
    const { container } = render(<TeamCarousel />);
    const track = container.querySelector("[data-lenis-prevent]") as HTMLElement;

    const start = track.scrollLeft;
    act(() => runFrames(5));
    expect(track.scrollLeft).toBeGreaterThan(start);

    act(() => runFrames(2000));
    expect(track.scrollLeft).toBeGreaterThanOrEqual(0);
    expect(track.scrollLeft).toBeLessThan(1000);
  });

  it("pauses while hovered and resumes afterwards", () => {
    const { container } = render(<TeamCarousel />);
    const track = container.querySelector("[data-lenis-prevent]") as HTMLElement;
    const wrapper = track.parentElement!;

    fireEvent.mouseEnter(wrapper);
    const paused = track.scrollLeft;
    act(() => runFrames(30));
    expect(track.scrollLeft).toBe(paused);

    fireEvent.mouseLeave(wrapper);
    act(() => runFrames(30));
    expect(track.scrollLeft).toBeGreaterThan(paused);
  });

  it("does not get stuck paused after a pointer interaction that ends outside", () => {
    const { container } = render(<TeamCarousel />);
    const track = container.querySelector("[data-lenis-prevent]") as HTMLElement;

    fireEvent.pointerDown(track);
    fireEvent.pointerLeave(track);
    const start = track.scrollLeft;
    act(() => runFrames(30));
    expect(track.scrollLeft).toBeGreaterThan(start);
  });

  it("still scrolls for reduced-motion users (slower, not stopped)", () => {
    const matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query.includes("prefers-reduced-motion"),
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => {},
    }));
    vi.stubGlobal("matchMedia", matchMedia);
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      writable: true,
      value: matchMedia,
    });

    const { container } = render(<TeamCarousel />);
    const track = container.querySelector("[data-lenis-prevent]") as HTMLElement;
    const start = track.scrollLeft;
    act(() => runFrames(30));
    expect(track.scrollLeft).toBeGreaterThan(start);
  });
});
