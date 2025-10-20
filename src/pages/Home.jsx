import { useNavigate } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import headphoneImg from "../assets/headphone.jpg";
import watchImg from "../assets/watch.jpg";
import mouseImg from "../assets/mouse.jpg";

const products = [
  { id: 1, name: "Wireless Headphones", price: 120, image: "headphoneImg" },
  { id: 2, name: "Smart Watch", price: 180, image: "watchImg" },
  { id: 3, name: "Gaming Mouse", price: 70, image: "mouseImg" },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onClick={() => navigate(`/product/${product.id}`)}
        />
      ))}
    </div>
  );
}
