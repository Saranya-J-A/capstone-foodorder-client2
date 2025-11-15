import { useState } from "react";
import api from "../api/api";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/user/login", form);
      const token = res.data?.token || null;

      if (token) localStorage.setItem("token", token);

      alert("Login successful");
      nav("/");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-black">
      <form
        onSubmit={submit}
        className="bg-white dark:bg-gray-900 p-8 rounded shadow w-96"
      >
        <h2 className="text-2xl font-bold text-yellow-400 mb-4">User Login</h2>

        <input
          className="w-full p-2 mb-3 border rounded"
          type="email"
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          className="w-full p-2 mb-3 border rounded"
          type="password"
          placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button className="w-full py-2 bg-yellow-400 rounded text-black font-semibold">
          Login
        </button>

        {/* Registration Link */}
        <p className="text-center text-sm text-gray-500 mt-4">
          Don’t have an account?{" "}
          <Link to="/register" className="text-yellow-400 font-semibold">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
