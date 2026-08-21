import Link from "next/link";
import { Inbox } from "lucide-react";

export default async function ProductsPage() {
  const response = await fetch("https://fakestoreapi.com/products");

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  const products = await response.json();

  //   const products = [];

  if (!products || products.length == 0) {
    return (
      <div className="flex justify-center flex-col items-center min-h-screen">
        <Inbox />
        <h2 className="text-2xl">No Products found</h2>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-3 gap-4">
      {products.map((product) => (
        <div
          key={product.id}
          className="bg-yellow-200 p-3  rounded-2xl border-2 border-amber-950"
        >
          <h1 className="font-bold text-2xl text-center">{product.id}</h1>
          <h2>{product.title}</h2>
          <p>{product.price}</p>
          <p>{product.description}</p>
          <div className="flex justify-center mt-4">
            <Link
              href={`/products/${product.id}`}
              className="bg-red-500 rounded-2xl p-2 text-white"
            >
              View Me
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
