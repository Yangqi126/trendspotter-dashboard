import { useState, useMemo, useCallback, useEffect } from "react";
import { TrendItem, SortOption } from "@/lib/types";
import { TrendCard } from "./TrendCard";
import { Search, RefreshCw, Zap, SlidersHorizontal, Newspaper, Terminal } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const SORTS: { value: SortOption; label: string }[] = [
  { value: "newest", label: "Newest" },
  { value: "popular", label: "Most Popular" },
];

export const Dashboard = () => {
  const [search, setSearch] = useState("");
  const [hnSort, setHnSort] = useState<SortOption>("newest");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [newsItems, setNewsItems] = useState<TrendItem[]>([]);
  const [hnItems, setHnItems] = useState<TrendItem[]>([]);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [newsRes, hnRes] = await Promise.all([
        supabase.functions.invoke("fetch-news"),
        supabase.functions.invoke("fetch-hackernews"),
      ]);
      if (newsRes.error) throw newsRes.error;
      if (hnRes.error) throw hnRes.error;
      setNewsItems(newsRes.data.items || []);
      setHnItems(hnRes.data.items || []);
    } catch (err: any) {
      console.error("Failed to fetch:", err);
      setError(err.message || "Failed to load trends");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const filterAndSort = useCallback(
    (items: TrendItem[], sortMode: SortOption) => {
      let result = items;
      if (search.trim()) {
        const q = search.toLowerCase();
        result = result.filter(
          (i) =>
            i.title.toLowerCase().includes(q) ||
            i.snippet?.toLowerCase().includes(q)
        );
      }
      if (sortMode === "newest")
        result = [...result].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      else
        result = [...result].sort((a, b) => (b.score ?? 0) - (a.score ?? 0));
      return result;
    },
    [search]
  );

  const filteredNews = useMemo(() => filterAndSort(newsItems, "newest"), [newsItems, filterAndSort]);
  const filteredHn = useMemo(() => filterAndSort(hnItems, hnSort), [hnItems, filterAndSort, hnSort]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-border" style={{ background: 'linear-gradient(180deg, hsl(222 30% 8% / 0.95), hsl(222 40% 5% / 0.85))', backdropFilter: 'blur(20px)' }}>
        <div className="max-w-3xl mx-auto px-4 py-5">
          <div className="flex items-center gap-3 mb-5">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <Zap className="w-5 h-5 text-primary" />
                <div className="absolute inset-0 w-5 h-5 text-primary blur-md opacity-60">
                  <Zap className="w-5 h-5" />
                </div>
              </div>
              <div>
                <h1 className="text-lg font-bold font-display tracking-tight bg-gradient-to-r from-primary via-cyan-300 to-blue-400 bg-clip-text text-transparent">
                  NeuralTrend Console
                </h1>
                <p className="text-[10px] font-mono text-muted-foreground tracking-widest uppercase">
                  AI Signal Monitoring Dashboard
                </p>
              </div>
            </div>
            <div className="flex-1" />
            <button
              onClick={fetchAll}
              disabled={loading}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono font-medium bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border hover:border-primary/30 transition-all disabled:opacity-50 hover:shadow-[0_0_12px_hsl(187_100%_50%/0.15)]"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>
          </div>

          {/* Search */}
          <div className="relative">
            <div className="absolute -inset-[1px] rounded-lg bg-gradient-to-r from-primary/30 via-blue-500/20 to-primary/30 pointer-events-none" />
            <div className="relative flex items-center rounded-lg" style={{ background: 'hsl(222 30% 8% / 0.7)', backdropFilter: 'blur(12px)' }}>
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search signals, keywords, sources..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none font-display"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-3xl mx-auto px-4 py-8">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <RefreshCw className="w-6 h-6 text-primary animate-spin" />
            <p className="text-sm font-mono text-muted-foreground">Scanning signals...</p>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <p className="text-sm text-destructive font-medium">Signal disruption detected</p>
            <p className="text-xs font-mono text-muted-foreground">{error}</p>
            <button
              onClick={fetchAll}
              className="text-xs font-mono text-primary hover:underline"
            >
              Retry connection
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-10">
            {/* NewsAPI Section */}
            <section>
              <div className="flex items-center gap-2 mb-4">
                <Newspaper className="w-4 h-4 text-primary" />
                <h2 className="text-base font-bold font-display text-foreground tracking-tight">News Signals</h2>
                <span className="text-xs font-mono text-muted-foreground">
                  {filteredNews.length} item{filteredNews.length !== 1 ? "s" : ""}
                </span>
              </div>
              {filteredNews.length === 0 ? (
                <p className="text-xs font-mono text-muted-foreground py-6 text-center">No signals detected</p>
              ) : (
                <div className="flex flex-col gap-2.5">
                  {filteredNews.map((item) => (
                    <TrendCard key={item.id} item={item} />
                  ))}
                </div>
              )}
            </section>

            {/* Hacker News Section */}
            <section>
              <div className="flex items-center gap-2 mb-4">
                <Terminal className="w-4 h-4 text-source-hackernews" />
                <h2 className="text-base font-bold font-display text-foreground tracking-tight">HackerNews Feed</h2>
                <span className="text-xs font-mono text-muted-foreground">
                  {filteredHn.length} item{filteredHn.length !== 1 ? "s" : ""}
                </span>
                <div className="flex items-center gap-1 ml-auto">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-muted-foreground" />
                  {SORTS.map((s) => (
                    <button
                      key={s.value}
                      onClick={() => setHnSort(s.value)}
                      className={`px-2.5 py-1 rounded-md text-xs font-mono font-medium transition-all ${
                        hnSort === s.value
                          ? "text-primary"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
              {filteredHn.length === 0 ? (
                <p className="text-xs font-mono text-muted-foreground py-6 text-center">No HackerNews signals</p>
              ) : (
                <div className="flex flex-col gap-2.5">
                  {filteredHn.map((item) => (
                    <TrendCard key={item.id} item={item} />
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
};
