import { type FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../components/UserContext";

export default function Login() {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();
  const { login } = useUser();

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (username.trim().length > 0) {
      login(username);
      navigate("/profile");
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ padding: 16, color: "#fff" }}>
      <label htmlFor="username" style={{ display: "block", marginBottom: 8 }}>
        Username
      </label>
      <input
        id="username"
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={{ padding: 8, width: 280 }}
      />
      <div style={{ marginTop: 12 }}>
        <button type="submit" className="btn btn--cta">
          Login
        </button>
      </div>
    </form>
  );
}
