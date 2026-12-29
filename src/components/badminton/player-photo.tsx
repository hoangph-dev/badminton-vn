import Image from "next/image";
import { disciplinesOf, type Player, type PlayerSummary } from "@/lib/badminton";
import { disciplineTone } from "@/lib/colors";
import { cn } from "@/lib/utils";

/** Ảnh tay vợt; không có ảnh được phép dùng thì hiện chữ cái đầu của tên. */
export function PlayerPhoto({
  player,
  className,
  priority = false,
}: {
  player: Player | PlayerSummary;
  className?: string;
  priority?: boolean;
}) {
  if (!player.image) {
    const [main] = "disciplines" in player ? player.disciplines : disciplinesOf(player);
    return (
      <span
        aria-hidden
        className={cn(
          "flex items-center justify-center bg-linear-to-br text-4xl font-extrabold text-white",
          disciplineTone(main).gradient,
          className,
        )}
      >
        {player.name
          .split(" ")
          .map((word) => word[0])
          .slice(-2)
          .join("")
          .toUpperCase()}
      </span>
    );
  }
  return (
    <Image
      src={player.image.url}
      width={player.image.width}
      height={player.image.height}
      alt={player.name}
      loading={priority ? "eager" : "lazy"}
      // Ảnh đã được Wikimedia thu nhỏ sẵn, không cần tốn hạn mức tối ưu ảnh của Vercel.
      unoptimized
      className={cn("object-cover object-top", className)}
    />
  );
}
