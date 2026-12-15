export type Product = {
  id: number;
  title: string;
  price: number;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
};

const PRODUCTS_URL = "https://fakestoreapi.com/products";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isProduct(value: unknown): value is Product {
  if (!isRecord(value) || !isRecord(value.rating)) return false;

  return (
    typeof value.id === "number" &&
    typeof value.title === "string" &&
    typeof value.price === "number" &&
    typeof value.category === "string" &&
    typeof value.image === "string" &&
    typeof value.rating.rate === "number" &&
    typeof value.rating.count === "number"
  );
}

export async function fetchProducts(
  signal?: AbortSignal
): Promise<Product[]> {
  const response = await fetch(PRODUCTS_URL, { signal });

  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`);
  }

  const data: unknown = await response.json();

  if (!Array.isArray(data) || !data.every(isProduct)) {
    throw new Error("The product service returned unexpected data.");
  }

  return data;
}
