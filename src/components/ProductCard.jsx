export default function ProductCard({ product, onClick }) {
  return (
    <div
      onClick={onClick}
      className="cursor-pointer bg-white shadow-md rounded-2xl p-4 hover:shadow-xl transition"
    >
      <img
        src={product.image}
        alt={product.name}
        className="rounded-xl mb-4 w-full h-48 object-cover"
      />
      <h2 className="text-lg font-semibold">{product.name}</h2>
      <p className="text-gray-600">💲{product.price}</p>
    </div>
  );
}
