import { formatDate, todayInVietnam, wikiUrl } from "@/lib/badminton";
import { checkedAt, isStale } from "@/lib/data";

/** Ghi nguồn, ngày kiểm tra gần nhất và cảnh báo khi dữ liệu có thể đã cũ. */
export function SourceNote({ page }: { page?: string | null }) {
  return (
    <p className="mt-8 text-sm text-muted-foreground">
      Nguồn:{" "}
      <a
        href={page ? wikiUrl(page) : "https://en.wikipedia.org/wiki/BWF_World_Tour"}
        target="_blank"
        rel="noopener noreferrer"
        className="text-primary hover:underline"
      >
        Wikipedia
      </a>{" "}
      (
      <a
        href="https://creativecommons.org/licenses/by-sa/4.0/deed.vi"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:underline"
      >
        CC BY-SA 4.0
      </a>
      ). Kiểm tra gần nhất: {formatDate(checkedAt)}.
      {isStale(todayInVietnam()) && (
        <strong className="text-foreground"> Dữ liệu có thể đã cũ do nguồn đang gián đoạn.</strong>
      )}
    </p>
  );
}
