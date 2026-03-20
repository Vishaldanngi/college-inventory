import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { api } from "../api/api";
import { useAuth } from "../context/AuthContext";

interface LoginProps {
  onLogin?: (newToken: string, newUser: any) => void;
}

const Login = ({ onLogin }: LoginProps) => {
  const navigate = useNavigate();
  const { login } = useAuth();


  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      console.log("Button clicked");
      const res = await api.post("/auth/login", {
        email,
        password,
      });
      console.log("API success", res.data);

      const newToken = res.data.token;
      const newUser = res.data.user || {}; // Assuming user data is available as res.data.user

      if (onLogin) {
        // If onLogin prop is provided, use it to update state in App.tsx
        onLogin(newToken, newUser);
        // App.tsx logic handles local storage saving, but we re-save here for safety/completeness if prop is used
        localStorage.setItem("token", newToken);
        localStorage.setItem("user", JSON.stringify(newUser));
      } else {
        // Fallback to original context logic if prop is not provided
        localStorage.setItem("token", newToken);
        login(newToken);
      }

      setTimeout(() => {
        navigate("/"); // redirect after login
      }, 50);
    } catch (err: any) {
      
      setError(
        err.response?.data?.message || "Invalid email or password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "200px 100px 100px auto" }}>
      <h2>Login</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 12 }}>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ width: "100%", padding: 8 }}
          />
        </div>

        <div style={{ marginBottom: 12 }}>
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: "100%", padding: 8 }}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{ width: "100%", padding: 10 }}
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
};

export default Login;
