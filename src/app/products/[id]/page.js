import FavouriteButton from "@/components/FavoriteButton";

export default async function ({ params }) {
  const { id } = await params;

  const response = await fetch(`https://fakestoreapi.com/products/${id}`);

  const product = await response.json();

  return (
    <div className="flex flex-col justify-center items-center bg-white rounded-2xl border-2 border-amber-300 m-10 p-4">
      <h2 className="font-bold text-6xl">{product.id}</h2>
      <p>{product.title}</p>
      <p>{product.price}</p>
      <p>{product.description}</p>
      <p>{product.category}</p>
      <img src={product.image} className="w-[200]"></img>
      <FavouriteButton/>
    </div>
  );
}
