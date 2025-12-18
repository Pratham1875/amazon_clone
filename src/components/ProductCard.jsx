import { Link } from "react-router-dom";
import Rating from "./Rating";

export default function ProductCard({ product }) {
  return (
    <div className="card">
      <img src={product.image} />
      <h3>{product.title}</h3>
      <p>₹{product.price}</p>
      <Rating value={product.rating} />
      <Link to={`/product/${product.id}`}>View</Link>
    </div>
  );
}
