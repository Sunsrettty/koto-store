import { NextResponse } from "next/server";
import { PRODUCTS, CATEGORIES } from "../../data/products";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") || "ทั้งหมด";
  const query = (searchParams.get("q") || "").trim().toLowerCase();

  const filtered = PRODUCTS.filter((product) => {
    const matchCategory = category === "ทั้งหมด" || product.category === category;
    const matchQuery =
      !query ||
      product.name.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query);
    return matchCategory && matchQuery;
  });

  return NextResponse.json({
    products: filtered,
    categories: CATEGORIES,
    total: filtered.length,
  });
}
