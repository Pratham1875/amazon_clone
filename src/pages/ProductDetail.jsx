import { useParams } from "react-router-dom";
import { products } from "../assets/products";
import { useStore } from "../context/StoreContext";

export default function ProductDetail() {
  const { id } = useParams();
  const { dispatch } = useStore();

  const product = products.find((p) => p.id == id);

  return (
    <div className="detail">
      <img src={product.image} />
      <div>
        <h2>{product.title}</h2>
        <p>{product.description}</p>
        <p>₹{product.price}</p>
        <button
          onClick={() =>
            dispatch({ type: "ADD_TO_CART", item: product })
          }
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
