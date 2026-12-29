import { CalendarDays, Clapperboard, User } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { site } from "@/data/site";
import { SectionHeading } from "./section-heading";

const points = [
  {
    icon: CalendarDays,
    title: "Lịch giải cả năm",
    text: "Từ Super 100 đến World Tour Finals: ngày đấu, địa điểm, tiền thưởng và nhà vô địch.",
  },
  {
    icon: User,
    title: "Hồ sơ tay vợt",
    text: "Thứ hạng, thành tích và những trận chung kết gần đây của tay vợt Việt Nam và thế giới.",
  },
  {
    icon: Clapperboard,
    title: "Highlight trên TikTok",
    text: "Những trận đấu hay được cắt gọn trên kênh. Muốn xem trận nào, cứ bình luận hoặc nhắn tin.",
  },
];

export function About() {
  return (
    <section id="ve-kenh" className="scroll-mt-16 bg-linear-to-br from-brand to-teal-800 py-16 text-white md:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-2">
        <div>
          <SectionHeading
            dark
            eyebrow="Về kênh"
            title="Một nơi để theo dõi cầu lông thế giới"
            description="badminton_vn là kênh TikTok của người mê cầu lông. Trang này giúp bạn biết sắp có giải nào và tay vợt mình thích đang đứng hạng mấy, còn highlight thì xem trên kênh."
          />
          <a
            href={site.tiktok.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full border border-white/20 px-4 py-2 text-sm font-medium hover:bg-white/10"
          >
            TikTok {site.tiktok.handle}
          </a>
        </div>
        <Stagger as="ul" className="space-y-4" stagger={0.12}>
          {points.map(({ icon: Icon, title, text }) => (
            <StaggerItem as="li" key={title} className="flex gap-4 rounded-2xl bg-white/10 p-5 transition-colors hover:bg-white/15">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-yellow text-brand-ink">
                <Icon className="size-5" />
              </span>
              <div>
                <h3 className="font-bold">{title}</h3>
                <p className="mt-1 text-sm text-white/70">{text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
