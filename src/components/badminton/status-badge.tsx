import { Badge } from "@/components/ui/badge";
import { statusLabel, type Status } from "@/lib/badminton";

const style: Record<Status, string> = {
  live: "bg-red-600 text-white",
  upcoming: "bg-emerald-100 text-emerald-900",
  finished: "bg-slate-200 text-slate-800",
  cancelled: "bg-red-100 text-red-800",
};

export function StatusBadge({ status }: { status: Status }) {
  return (
    <Badge className={style[status]}>
      {status === "live" && (
        <span aria-hidden className="relative flex size-2">
          <span className="absolute size-full rounded-full bg-white motion-safe:animate-ping" />
          <span className="size-2 rounded-full bg-white" />
        </span>
      )}
      {statusLabel[status]}
    </Badge>
  );
}
