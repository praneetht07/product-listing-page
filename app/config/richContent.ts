import type { RichContentConfig } from "../components/rich-content/types";

export const richContentConfig = [
  {
    id: "featured-promo",
    type: "promoBanner",
    afterRow: 2,
    props: {
      eyebrow: "Featured",
      title: "Something for every day",
      description:
        "Explore our hand-picked products and find your next favorite.",
    },
  },
] satisfies RichContentConfig[];
