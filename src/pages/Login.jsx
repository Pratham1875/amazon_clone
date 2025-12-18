import { useState } from "react";
import { useStore } from "../context/StoreContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [name, setName] = useState("");
  const { dispatch } = useStore();
  const navigate = useNavigate();

  const login = () => {
    localStorage.setItem("user", JSON.stringify(name));
    dispatch({ type: "SET_USER", user: name });
    navigate("/");
  };

  return (
    <div>
      <h2>Login</h2>
      <input onChange={(e) => setName(e.target.value)} />
      <button onClick={login}>Login</button>
    </div>
  );
}
