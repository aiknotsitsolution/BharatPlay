import { describe, expect, it } from "vitest";
import { isShortOwnedByUser } from "../src/components/shorts/shortOwnership";

describe("Shorts ownership", () => {
  it("recognizes an owned short with a populated uploader", () => {
    expect(
      isShortOwnedByUser(
        { raw: { uploadedBy: { _id: "user-1" } } },
        "user-1",
      ),
    ).toBe(true);
  });

  it("falls back to the creator when no uploader is present", () => {
    expect(
      isShortOwnedByUser(
        { raw: { creator: { id: "user-1" } } },
        "user-1",
      ),
    ).toBe(true);
  });

  it("does not treat another user's short or a signed-out view as owned", () => {
    const short = { raw: { uploadedBy: "user-2" } };

    expect(isShortOwnedByUser(short, "user-1")).toBe(false);
    expect(isShortOwnedByUser(short, null)).toBe(false);
  });

  it("uses the uploader as the owner when both ownership fields exist", () => {
    expect(
      isShortOwnedByUser(
        { raw: { uploadedBy: "user-2", creator: "user-1" } },
        "user-1",
      ),
    ).toBe(false);
  });
});
