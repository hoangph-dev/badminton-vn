import { Reveal } from "@/components/motion/reveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  /** Dùng trên nền tối. */
  dark?: boolean;
}) {
  return (
    <Reveal className="mb-8 max-w-2xl">
      <p className={`text-sm font-semibold uppercase tracking-wider ${dark ? "text-brand-yellow" : "text-primary"}`}>{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-balance md:text-4xl">
        {title}
      </h2>
      {description && <p className={`mt-3 ${dark ? "text-brand-mist" : "text-muted-foreground"}`}>{description}</p>}
    </Reveal>
  );
}
