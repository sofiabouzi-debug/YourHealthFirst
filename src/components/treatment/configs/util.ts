import priceListRaw from "@/data/priceList_raw.json";

type Row = { service: string; price: string; note?: string };
type Section = { id: string; items: Row[] };
const sections = priceListRaw as unknown as Section[];

export const consultation = sections.find((s) => s.id === "general-fees")?.items[0];

export const rowsOf = (id: string): Row[] => sections.find((s) => s.id === id)?.items ?? [];

/** Price text of the first row in a price-list section whose name matches */
export const priceOf = (id: string, re: RegExp): string => rowsOf(id).find((r) => re.test(r.service))?.price ?? "";

/** The first £ amount in a price string, as a number */
export const amount = (p: string): number => {
  const m = p.replace(/,/g, "").match(/£\s*(\d+)/);
  return m ? Number(m[1]) : NaN;
};

export const consultationLine = () => {
  const price = consultation?.price ?? "";
  const note = consultation?.note ?? "";
  return `${price}${note ? `, and ${note.charAt(0).toLowerCase()}${note.slice(1)}` : ""}`;
};

/** Marks a sentence for Sofia on the draft. The marker is removed from the FAQ markup and shown only in draft. */
export const draftNote = (text: string) => ` [Sofia to confirm: ${text}]`;
