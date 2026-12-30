import { PageShell } from "@/components/landing/page-shell";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Quyền riêng tư",
  "Trang badminton_vn thu thập dữ liệu gì, để làm gì và cách bạn từ chối.",
  "/quyen-rieng-tu",
);

const link = "font-medium text-primary underline";

export default function PrivacyPage() {
  return (
    <PageShell>
      <article className="max-w-2xl space-y-4 [&_h2]:pt-4 [&_h2]:text-xl [&_h2]:font-bold">
        <h1 className="text-4xl font-extrabold tracking-tight">Quyền riêng tư</h1>
        <p>
          Trang không có tài khoản, không yêu cầu bạn nhập tên, email hay số điện thoại. Trang chỉ đo
          lượt truy cập để biết nội dung nào hữu ích.
        </p>
        <h2>Dữ liệu được thu thập</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Google Analytics 4:</strong> trang bạn xem (gồm từ khóa và bộ lọc có trong địa chỉ
            trang), nguồn truy cập, loại thiết bị, trình duyệt, khu vực gần đúng và lượt bấm sang
            TikTok. Công cụ này dùng cookie để nhận ra lượt quay lại. Các tính năng quảng cáo cá nhân
            hóa đã được tắt.
          </li>
          <li>
            <strong>Vercel Web Analytics:</strong> trang bạn xem (gồm địa chỉ trang), nguồn truy cập,
            loại thiết bị, trình duyệt và quốc gia. Công cụ này không dùng cookie.
          </li>
          <li>
            <strong>Vercel Speed Insights:</strong> tốc độ tải trang, loại thiết bị và quốc gia.
          </li>
        </ul>
        <h2>Bên thứ ba</h2>
        <p>
          Dữ liệu đo lường do Google và Vercel xử lý, có thể ở ngoài Việt Nam. Ảnh tay vợt được tải từ
          Wikimedia nên máy chủ của họ nhận được địa chỉ IP của bạn. Xem thêm{" "}
          <a className={link} href="https://policies.google.com/privacy?hl=vi">
            chính sách của Google
          </a>
          .
        </p>
        <h2>Cách từ chối</h2>
        <p>
          Bạn có thể chặn hoặc xóa cookie trong trình duyệt, hoặc cài{" "}
          <a className={link} href="https://tools.google.com/dlpage/gaoptout?hl=vi">
            tiện ích chặn Google Analytics
          </a>
          . Trang vẫn hoạt động đầy đủ.
        </p>
        <h2>Liên hệ</h2>
        <p>
          Nhắn tin cho{" "}
          <a className={link} href={site.tiktok.url} target="_blank" rel="noopener noreferrer">
            {site.tiktok.handle}
          </a>{" "}
          trên TikTok.
        </p>
      </article>
    </PageShell>
  );
}
