import { Link } from "@tanstack/react-router";

export default function AttentionList({ items }) {
  if (!items.length) {
    return (
      <p className="py-6 text-sm text-muted-foreground">
        Nothing needs water right now. Every field is at or above its target.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-border/60">
      {items.map((item) => (
        <li key={item.id} className="flex items-center justify-between gap-4 py-3.5 first:pt-2 last:pb-0">
          <div className="min-w-0">
            <Link
              to="/fields/$fieldId"
              params={{ fieldId: item.id }}
              className="truncate text-sm font-medium hover:underline"
            >
              {item.name}
            </Link>
            <p className="text-xs text-muted-foreground">
              {item.crop || "Crop not set"} · {item.method || "Method not set"}
            </p>
          </div>
          <div className="shrink-0 text-right">
            <p className="text-sm tabular-nums">
              <span className="font-medium text-destructive">
                {item.moisture != null ? `${item.moisture}%` : "No reading"}
              </span>
              {item.moisture != null && (
                <span className="text-xs text-muted-foreground"> / {item.target}%</span>
              )}
            </p>
            <p className="text-[11px] text-muted-foreground">{item.due}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
