import { describe, expect, it } from "vitest";

import { MAX_FILE_BYTES, MAX_VIDEO_BYTES, maxBytesFor, maxSizeLabel } from "@/lib/storage";

describe("upload size limits", () => {
  it("caps videos at 20MB", () => {
    expect(maxBytesFor("video/mp4")).toBe(MAX_VIDEO_BYTES);
    expect(maxBytesFor("video/quicktime")).toBe(MAX_VIDEO_BYTES);
    expect(maxSizeLabel("video/mp4")).toBe("20MB");
  });

  it("keeps the 50MB cap for images and PDFs", () => {
    expect(maxBytesFor("image/png")).toBe(MAX_FILE_BYTES);
    expect(maxBytesFor("application/pdf")).toBe(MAX_FILE_BYTES);
    expect(maxSizeLabel("image/jpeg")).toBe("50MB");
  });
});
