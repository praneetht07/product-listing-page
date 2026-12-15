"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const INITIAL_BATCH_SIZE = 8;
const BATCH_SIZE = 8;

export function useInfiniteScroll<T>(items: readonly T[]) {
  const [visibleCount, setVisibleCount] = useState(INITIAL_BATCH_SIZE);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const hasMore = visibleCount < items.length;

  const loadMore = useCallback(() => {
    setVisibleCount((count) => Math.min(count + BATCH_SIZE, items.length));
  }, [items.length]);

  const reset = useCallback(() => {
    setVisibleCount(INITIAL_BATCH_SIZE);
  }, []);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !hasMore) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) loadMore();
      },
      { rootMargin: "200px" }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMore, loadMore, visibleCount]);

  return {
    visibleItems: items.slice(0, visibleCount),
    sentinelRef,
    hasMore,
    reset,
  };
}
