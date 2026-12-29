import { ViewTransition } from "react";

/** Bọc ảnh ở danh sách và ở trang hồ sơ để trình duyệt nối hai vị trí thành một chuyển động. */
export function PlayerTransition({ slug, children }: { slug: string; children: React.ReactNode }) {
  return (
    <ViewTransition name={`player-${slug}`} share="morph" default="none">
      {children}
    </ViewTransition>
  );
}
