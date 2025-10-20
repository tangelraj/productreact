import { useParams, Link } from "react-router-dom";

const products = [
  { id: 1, name: "Wireless Headphones", price: 120, description: "High-quality sound with noise cancellation.", image: "https://via.placeholder.com/400" },
  { id: 2, name: "Smart Watch", price: 180, description: "Track fitness, sleep, and receive notifications.", image: "https://via.placeholder.com/400" },
  { id: 3, name: "Gaming Mouse", price: 70, description: "Ergonomic design with customizable buttons.", image: "https://via.placeholder.com/400" },
];

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return <h2 className="text-center text-red-500 text-xl">Product not found!</h2>;
  }

  return (
    <div className="max-w-xl mx-auto bg-white shadow-md rounded-2xl p-6 text-center">
      <img
        src={product.image}
        alt={product.name}
        className="rounded-xl w-full h-64 object-cover mb-4"
      />
      <h2 className="text-2xl font-bold text-indigo-600">{product.name}</h2>
      <p className="text-gray-600 mt-2">{product.description}</p>
      <p className="text-lg font-semibold mt-3">💲{product.price}</p>

      <Link
        to="/"
        className="inline-block mt-5 bg-indigo-500 text-white px-5 py-2 rounded-lg hover:bg-indigo-600"
      >
        ← Back to Products
      </Link>
    </div>
  );
}
