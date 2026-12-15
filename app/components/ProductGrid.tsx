"use client";

import { useEffect, useState, type ReactNode } from "react";
import ProductTile from "./ProductTile";
import RichContentRenderer from "./rich-content/RichContentRenderer";
import type { RichContentConfig } from "./rich-content/types";
import type { Product } from "@/lib/products";

const TABLET_BREAKPOINT = "(min-width: 40rem)";
const DESKTOP_BREAKPOINT = "(min-width: 64rem)";

function useResponsiveColumnCount() {
  const [columnCount, setColumnCount] = useState(1);

  useEffect(() => {
    const tabletQuery = window.matchMedia(TABLET_BREAKPOINT);
    const desktopQuery = window.matchMedia(DESKTOP_BREAKPOINT);

    function updateColumnCount() {
      setColumnCount(desktopQuery.matches ? 4 : tabletQuery.matches ? 2 : 1);
    }

    updateColumnCount();
    tabletQuery.addEventListener("change", updateColumnCount);
    desktopQuery.addEventListener("change", updateColumnCount);

    return () => {
      tabletQuery.removeEventListener("change", updateColumnCount);
      desktopQuery.removeEventListener("change", updateColumnCount);
    };
  }, []);

  return columnCount;
}

export default function ProductGrid({
  products,
  richContent,
}: {
  products: Product[];
  richContent: RichContentConfig[];
}) {
  const columnCount = useResponsiveColumnCount();
  const contentAfterProductCount = new Map<number, RichContentConfig[]>();

  for (const item of richContent) {
    const afterProductCount = item.afterRow * columnCount;
    if (afterProductCount > products.length) continue;

    const itemsAtPosition = contentAfterProductCount.get(afterProductCount) ?? [];
    itemsAtPosition.push(item);
    contentAfterProductCount.set(afterProductCount, itemsAtPosition);
  }

  const gridItems: ReactNode[] = [];

  products.forEach((product, index) => {
    gridItems.push(<ProductTile key={`product-${product.id}`} product={product} />);

    const contentAtPosition = contentAfterProductCount.get(index + 1);
    contentAtPosition?.forEach((item) => {
      gridItems.push(
        <div key={`rich-${item.id}`} className="col-span-full">
          <RichContentRenderer item={item} />
        </div>
      );
    });
  });

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {gridItems}
    </div>
  );
}
