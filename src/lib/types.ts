export type SortOption = "newest" | "popular";

export interface TrendItem {
  id: string;
  title: string;
  url: string;
  source: string;
  date: string;
  snippet?: string;
  score?: number;
  comments?: number;
}
