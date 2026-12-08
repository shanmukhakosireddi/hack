import type { Item, Notice } from "../types";
import { seedItems } from "../data/mockData";
const ITEMS_KEY="lfd_items_v1", NOTICES_KEY="lfd_notices_v1";
export function getItems(): Item[] {
  try { const raw=localStorage.getItem(ITEMS_KEY); if(raw) return JSON.parse(raw) as Item[]; localStorage.setItem(ITEMS_KEY,JSON.stringify(seedItems)); return seedItems; }
  catch { return seedItems; }
}
export function saveItems(items: Item[]) { localStorage.setItem(ITEMS_KEY,JSON.stringify(items)); }
export function getNotices(): Notice[] {
 try { return JSON.parse(localStorage.getItem(NOTICES_KEY)||"[]") as Notice[]; } catch { return []; }
}
export function saveNotices(n: Notice[]) { localStorage.setItem(NOTICES_KEY,JSON.stringify(n)); }
export function resetDemo() { localStorage.removeItem(ITEMS_KEY); localStorage.removeItem(NOTICES_KEY); }
