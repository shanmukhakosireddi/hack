export type ItemStatus = "open" | "matched" | "recovered";
export type ItemKind = "lost" | "found";
export interface Item {
  id: string; kind: ItemKind; name: string; category: string; description: string;
  location: string; date: string; time: string; image: string; status: ItemStatus;
  createdAt: number; contact: string; color: string;
}
export interface Match {
  id: string; lostId: string; foundId: string; imageScore: number;
  descriptionScore: number; locationScore: number; timeScore: number; total: number;
}
export interface Notice { id: string; title: string; body: string; time: string; read: boolean; }
