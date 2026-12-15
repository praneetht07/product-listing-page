import type { PromoBannerProps } from "./types";

export default function PromoBanner({
  eyebrow,
  title,
  description,
}: PromoBannerProps) {
  return (
    <aside className="rounded-lg bg-zinc-900 px-6 py-8 text-white sm:px-10">
      <p className="text-sm font-semibold uppercase tracking-wide text-zinc-300">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-2xl font-semibold">{title}</h2>
      <p className="mt-2 max-w-2xl text-zinc-300">{description}</p>
    </aside>
  );
}
