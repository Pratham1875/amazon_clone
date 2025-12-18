import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";

export default function Header() {
  const { state, dispatch } = useStore();

  return (
    <header className="header">
      <Link to="/">AmazonClone</Link>

      <nav>
        <button
          className="theme-btn"
          onClick={() => dispatch({ type: "TOGGLE_THEME" })}
        >
          {state.theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>

        <Link to="/cart">Cart ({state.cart.length})</Link>

        {state.user ? (
          <span>Hello, {state.user}</span>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </nav>
    </header>
  );
}
