import { MobileFollowBar } from "./mobile-follow-bar";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

/** Khung chung cho các trang con. */
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 md:py-14">{children}</main>
      <SiteFooter />
      <MobileFollowBar />
    </>
  );
}
