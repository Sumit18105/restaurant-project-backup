import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post(
        "http://localhost:5000/api/admin/login",
        formData
      );

      // ✅ Store token correctly
      localStorage.setItem("token", res.data.token);

      navigate("/admin/dashboard");

    } catch {
      setError("Invalid login credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <form
        onSubmit={handleLogin}
        className="bg-gray-900 p-10 rounded-xl space-y-6 w-full max-w-md"
      >
        <h2 className="text-3xl text-yellow-500 text-center">
          Admin Login
        </h2>

        {error && (
          <p className="text-red-500 text-center">{error}</p>
        )}

        <input
          type="email"
          placeholder="Email"
          required
          className="form-input"
          onChange={(e) =>
            setFormData({ ...formData, email: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          required
          className="form-input"
          onChange={(e) =>
            setFormData({ ...formData, password: e.target.value })
          }
        />

        <button className="w-full bg-yellow-500 text-black py-3 rounded hover:bg-yellow-600 transition">
          Login
        </button>
      </form>
    </div>
  );
}

export default AdminLogin;