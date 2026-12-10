export type LibraryAvailability = "hosted" | "unavailable at origin";

export interface LibraryFile {
  title: string;
  category: string;
  category_slug: string;
  date: string;
  original_url: string;
  hosted_path: string | null;
  type: string;
  size: number | null;
  sha256: string | null;
  availability: LibraryAvailability | string;
  id: string;
  ext: string;
}

export interface LibraryManifest {
  source: string;
  generated_by?: string;
  counts: {
    listed: number;
    hosted: number;
    unavailable_at_origin: number;
    total_hosted_bytes?: number;
  };
  files: LibraryFile[];
  synced_at?: string;
  sync_status?: "ok" | "fallback" | "empty";
  sync_error?: string;
}

export function formatBytes(size: number | null | undefined): string {
  if (size == null || Number.isNaN(size)) return "—";
  if (size < 1024) return `${size} B`;
  const units = ["KB", "MB", "GB"];
  let value = size / 1024;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit += 1;
  }
  return `${value.toFixed(value >= 10 ? 0 : 1)} ${units[unit]}`;
}

export function uniqueCategories(files: LibraryFile[]): string[] {
  return [...new Set(files.map((f) => f.category).filter(Boolean))].sort((a, b) =>
    a.localeCompare(b, "fa"),
  );
}

export function filterLibraryFiles(
  files: LibraryFile[],
  query: string,
  category: string,
): LibraryFile[] {
  const q = query.trim().toLowerCase();
  return files.filter((file) => {
    const categoryOk = !category || category === file.category;
    if (!categoryOk) return false;
    if (!q) return true;
    return (
      file.title.toLowerCase().includes(q) ||
      file.category.toLowerCase().includes(q) ||
      file.id.toLowerCase().includes(q)
    );
  });
}

export function publicFileUrl(base: string, hostedPath: string | null): string | null {
  if (!hostedPath) return null;
  const normalized = base.endsWith("/") ? base.slice(0, -1) : base;
  return `${normalized}/${hostedPath.replace(/^\//, "")}`;
}
