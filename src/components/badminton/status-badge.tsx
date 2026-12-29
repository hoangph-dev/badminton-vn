import { Badge } from "@/components/ui/badge";
import { statusLabel, type Status } from "@/lib/badminton";

const style: Record<Status, string> = {
  live: "bg-tomato text-white",
  upcoming: "bg-secondary text-secondary-foreground",
  finished: "bg-muted text-muted-foreground",
  cancelled: "border-tomato bg-card text-tomato",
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
