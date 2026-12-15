"use client";

import { useEffect, useState } from "react";
import ProductGrid from "./components/ProductGrid";
import { fetchProducts, type Product } from "@/lib/products";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import { richContentConfig } from "./config/richContent";

type LoadState = "loading" | "error" | "success";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loadState, setLoadState] = useState<LoadState>("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCatalog() {
      setLoadState("loading");
      setErrorMessage("");

      try {
        setProducts(await fetchProducts(controller.signal));
        setLoadState("success");
      } catch (error) {
        if (controller.signal.aborted) return;

        setErrorMessage(
          error instanceof Error ? error.message : "Unable to load products."
        );
        setLoadState("error");
      }
    }

    void loadCatalog();
    return () => controller.abort();
  }, [retryCount]);

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((product) => product.category === selectedCategory);
  const categories = [...new Set(products.map((product) => product.category))];
  const {
    visibleItems,
    sentinelRef,
    hasMore,
    reset: resetVisibleCount,
  } = useInfiniteScroll(filteredProducts);

  function handleCategoryChange(category: string) {
    setSelectedCategory(category);
    resetVisibleCount();
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-10">
      <header className="mb-8">
        <h1 className="text-3xl font-semibold">Products</h1>
        <p className="mt-2 text-zinc-600">
          Browse products from the Fake Store API.
        </p>
      </header>

      {loadState === "loading" && (
        <p role="status" className="py-8 text-zinc-600">
          Loading products...
        </p>
      )}

      {loadState === "error" && (
        <section role="alert" className="py-8">
          <p className="text-red-700">Could not load products: {errorMessage}</p>
          <button
            type="button"
            className="mt-4 rounded border border-zinc-300 px-4 py-2 hover:bg-zinc-100"
            onClick={() => setRetryCount((count) => count + 1)}
          >
            Try again
          </button>
        </section>
      )}

      {loadState === "success" && (
        <>
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <label htmlFor="category-filter" className="font-medium">
              Category
            </label>
            <select
              id="category-filter"
              className="w-52 rounded border border-zinc-300 bg-white px-3 py-2"
              value={selectedCategory}
              onChange={(event) => handleCategoryChange(event.target.value)}
            >
              <option value="all">All categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            <button
              type="button"
              className="cursor-pointer rounded border border-zinc-300 bg-white px-3 py-2 text-sm transition-colors hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-white"
              disabled={selectedCategory === "all"}
              onClick={() => handleCategoryChange("all")}
            >
              Clear filter
            </button>
          </div>

          {filteredProducts.length === 0 ? (
            <p className="py-8 text-zinc-600">No products found.</p>
          ) : (
            <ProductGrid products={visibleItems} richContent={richContentConfig} />
          )}
          {hasMore && <div ref={sentinelRef} aria-hidden="true" className="h-8" />}
        </>
      )}
    </main>
  );
}
