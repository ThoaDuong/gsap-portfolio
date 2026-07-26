import { describe, expect, it } from "vitest";
import { resolveExperienceMode } from "./experience-mode";

describe("resolveExperienceMode", () => {
    it("returns 3d for a desktop viewport with no reduced-motion preference", () => {
        expect(resolveExperienceMode(1024, false)).toBe("3d");
    });

    it("returns 2d for a desktop viewport when reduced-motion is preferred", () => {
        expect(resolveExperienceMode(1024, true)).toBe("2d");
    });

    it("returns 2d for a mobile viewport with no reduced-motion preference", () => {
        expect(resolveExperienceMode(375, false)).toBe("2d");
    });

    it("returns 2d for a mobile viewport when reduced-motion is preferred", () => {
        expect(resolveExperienceMode(375, true)).toBe("2d");
    });

    it("returns 2d exactly below the desktop breakpoint", () => {
        expect(resolveExperienceMode(1023, false)).toBe("2d");
    });

    it("returns 3d exactly at the desktop breakpoint", () => {
        expect(resolveExperienceMode(1024, false)).toBe("3d");
    });
});
