import { TrendItem } from "@/lib/types";
import { ExternalLink } from "lucide-react";

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

export const TrendCard = ({ item }: { item: TrendItem }) => (
  <a
    href={item.url || '#'}
    target="_blank"
    rel="noopener noreferrer"
    className="group block rounded-lg bg-card border border-border p-3.5 sm:p-4 transition-all hover:border-primary/40 hover:shadow-[0_0_20px_hsl(187_100%_50%/0.08)] border-l-2 border-l-primary/30 hover:border-l-primary"
  >
    <div className="flex items-start justify-between gap-3">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-primary/10 text-primary border border-primary/20">
            {item.source}
          </span>
          <span className="text-[10px] font-mono text-muted-foreground">{timeAgo(item.date)}</span>
        </div>
        <h3 className="text-sm sm:text-[15px] font-bold leading-snug text-foreground group-hover:text-primary transition-colors line-clamp-2">
          {item.title}
        </h3>
        {item.snippet && (
          <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed line-clamp-2">
            {item.snippet}
          </p>
        )}
      </div>
      <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0 mt-1" />
    </div>
  </a>
);
