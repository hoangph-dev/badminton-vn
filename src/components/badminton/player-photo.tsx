import Image from "next/image";
import type { Player } from "@/lib/badminton";
import { cn } from "@/lib/utils";

/** Ảnh tay vợt; không có ảnh được phép dùng thì hiện chữ cái đầu của tên. */
export function PlayerPhoto({
  player,
  className,
  priority = false,
}: {
  player: Player;
  className?: string;
  priority?: boolean;
}) {
  if (!player.image)
    return (
      <span
        aria-hidden
        className={cn(
          "flex items-center justify-center bg-secondary text-2xl font-extrabold text-secondary-foreground",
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
