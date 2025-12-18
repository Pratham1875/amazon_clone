import { useStore } from "../context/StoreContext";
import { Link } from "react-router-dom";

export default function Cart() {
  const { state, dispatch } = useStore();

  const total = state.cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div>
      <h2>Your Cart</h2>
      {state.cart.map((item, i) => (
        <div key={i}>
          {item.title} - ₹{item.price}
          <button
            onClick={() =>
              dispatch({ type: "REMOVE_FROM_CART", index: i })
            }
          >
            Remove
          </button>
        </div>
      ))}
      <h3>Total: ₹{total}</h3>
      <Link to="/checkout">Proceed to Checkout</Link>
    </div>
  );
}
