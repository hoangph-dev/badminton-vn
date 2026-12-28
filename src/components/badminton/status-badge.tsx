import { Badge } from "@/components/ui/badge";
import { statusLabel, type Status } from "@/lib/badminton";

const variant = {
  live: "default",
  upcoming: "secondary",
  finished: "outline",
  cancelled: "destructive",
} as const;

export function StatusBadge({ status }: { status: Status }) {
  return <Badge variant={variant[status]}>{statusLabel[status]}</Badge>;
}
