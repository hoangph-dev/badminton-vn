import { ChevronDown } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { site } from "@/data/site";
import { SectionHeading } from "./section-heading";

const faqs = [
  {
    q: "Thông tin trên trang lấy từ đâu?",
    a: "Từ Wikipedia tiếng Anh, được hệ thống tự động kiểm tra mỗi ngày. Mỗi trang đều ghi nguồn và ngày kiểm tra gần nhất.",
  },
  {
    q: "Sao không có giờ của từng trận?",
    a: "Hiện chưa có nguồn miễn phí và ổn định cho giờ từng trận, nên trang chỉ ghi ngày diễn ra giải. Lịch chi tiết theo ngày có trên trang chính thức của BWF.",
  },
  {
    q: "Khi nào có kết quả của một giải?",
    a: "Sau trận chung kết, khi Wikipedia cập nhật và hệ thống kiểm tra lại. Thông tin có thể chậm hoặc sai sót, hãy đối chiếu với BWF khi cần chính xác tuyệt đối.",
  },
  {
    q: "Trang này có phải của BWF không?",
    a: `Không. Đây là trang của kênh TikTok ${site.tiktok.handle}, không liên kết với BWF. Bản quyền trận đấu thuộc về BWF và các đơn vị phát sóng.`,
  },
];

export function Faq() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4">
        <SectionHeading eyebrow="Hỏi đáp" title="Câu hỏi thường gặp" />
        <Reveal className="divide-y rounded-2xl border bg-card" delay={0.1}>
          {faqs.map((f) => (
            <details key={f.q} className="group px-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <p className="pb-5 text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
