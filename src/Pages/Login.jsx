import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const API_BASE_URL = "http://localhost:3000/user/api/v1";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(`${API_BASE_URL}/userLogin`, form, {
        withCredentials: true,
      });

      localStorage.setItem("currentUser", JSON.stringify(res.data.user));
      navigate("/dashboard", { state: { user: res.data.user } });
    } catch (err) {
      alert(err.response?.data?.message || "Invalid email or password");
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen flex flex-col">

      {/* TOP LOGO */}
      <div className="text-center mt-10">
        <h1 className="text-blue-600 text-5xl font-bold">facebook</h1>
      </div>

      {/* LOGIN CARD */}
      <div className="flex justify-center mt-10">
        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-xl shadow-lg w-[380px]"
        >
          <h2 className="text-2xl text-center mb-6">
            Log in to Facebook
          </h2>

          <input
            name="email"
            placeholder="Email address or phone number"
            onChange={handleChange}
            className="w-full p-3 border rounded mb-3"
            required
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full p-3 border rounded mb-3"
            required
          />

          <button className="w-full bg-blue-600 text-white p-3 rounded font-bold text-lg">
            Log In
          </button>

          <p className="text-center text-blue-600 mt-4 cursor-pointer">
            Forgotten password?
          </p>

          <hr className="my-5" />

          <Link to="/signup">
            <button
              type="button"
              className="w-full bg-green-500 text-white p-3 rounded font-bold"
            >
              Create New Account
            </button>
          </Link>
        </form>
      </div>

      {/* FOOTER */}
      <p className="text-center text-gray-500 mt-10 text-sm">
        Facebook Clone © 2026
      </p>
    </div>
  );
};

export default Login;
