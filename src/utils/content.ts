/**
 * Content collection ids look like `citysensees` / `citysenseen`
 * (`<name>.<lang>.md`, slugified). Strip the locale suffix to get a
 * slug shared by both language versions of an entry.
 */
export function entrySlug(id: string): string {
  return id.replace(/[-.]?(es|en)(\.md)?$/i, "");
}

/** "YYYY-MM" → absolute month index (year * 12 + month0). */
export function toMonthIndex(value: string): number {
  const [year, month] = value.split("-").map(Number);
  return year * 12 + (month - 1);
}

/** Month index of the build date, used for open-ended ("present") periods. */
export function currentMonthIndex(): number {
  const now = new Date();
  return now.getFullYear() * 12 + now.getMonth();
}

export interface MonthRange {
  start: number;
  end: number; // inclusive
}

export function rangeOf(start: string, end: string | null): MonthRange {
  return {
    start: toMonthIndex(start),
    end: end ? toMonthIndex(end) : currentMonthIndex(),
  };
}
