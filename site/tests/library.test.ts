import { describe, expect, it } from "vitest";
import {
  filterLibraryFiles,
  formatBytes,
  publicFileUrl,
  uniqueCategories,
  type LibraryFile,
} from "../src/lib/library";

const files: LibraryFile[] = [
  {
    title: "آئین‌نامه کمیته آموزش",
    category: "کمیته آموزش",
    category_slug: "komite-amoozesh",
    date: "1403/12/04",
    original_url: "https://example.test/a.pdf",
    hosted_path: "files/komite-amoozesh/a.pdf",
    type: "application/pdf",
    size: 2048,
    sha256: null,
    availability: "hosted",
    id: "AAA",
    ext: "pdf",
  },
  {
    title: "Unavailable handout",
    category: "بدون دسته",
    category_slug: "bedoon-daste",
    date: "",
    original_url: "https://example.test/b.pdf",
    hosted_path: null,
    type: "application/pdf",
    size: null,
    sha256: null,
    availability: "unavailable at origin",
    id: "BBB",
    ext: "pdf",
  },
];

describe("library helpers", () => {
  it("formats byte sizes", () => {
    expect(formatBytes(null)).toBe("—");
    expect(formatBytes(512)).toBe("512 B");
    expect(formatBytes(2048)).toBe("2.0 KB");
  });

  it("filters by query and category using real metadata fields only", () => {
    expect(filterLibraryFiles(files, "آموزش", "").map((f) => f.id)).toEqual(["AAA"]);
    expect(filterLibraryFiles(files, "", "بدون دسته").map((f) => f.id)).toEqual(["BBB"]);
    expect(filterLibraryFiles(files, "zzz", "")).toEqual([]);
  });

  it("lists unique categories and builds public URLs", () => {
    expect(uniqueCategories(files)).toEqual(["بدون دسته", "کمیته آموزش"]);
    expect(
      publicFileUrl("https://alpinschool.github.io/msfi-library", "files/x.pdf"),
    ).toBe("https://alpinschool.github.io/msfi-library/files/x.pdf");
    expect(publicFileUrl("https://example.test", null)).toBeNull();
  });
});
