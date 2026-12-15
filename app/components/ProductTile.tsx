import Image from "next/image";
import type { Product } from "@/lib/products";

export default function ProductTile({ product }: { product: Product }) {
  return (
    <article className="flex h-full flex-col rounded-lg border border-zinc-200 bg-white p-4">
      <div className="relative mb-4 aspect-square w-full bg-white">
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-contain p-4"
        />
      </div>
      <h2 className="line-clamp-2 min-h-12 font-medium">{product.title}</h2>
      <p className="mt-2 text-lg font-semibold">${product.price.toFixed(2)}</p>
      <p
        className="mt-1 text-sm text-zinc-600"
        aria-label={`Rated ${product.rating.rate} out of 5 from ${product.rating.count} reviews`}
      >
        <span aria-hidden="true">★</span> {product.rating.rate.toFixed(1)}{" "}
        <span aria-hidden="true">({product.rating.count} reviews)</span>
      </p>
      <button
        type="button"
        className="mt-4 rounded bg-zinc-900 px-4 py-2 text-white hover:bg-zinc-700"
      >
        Add to Cart
      </button>
    </article>
  );
}
