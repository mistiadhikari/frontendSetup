import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const API_BASE_URL = "http://localhost:3000/user/api/v1";

const Signup = () => {
  const navigate = useNavigate();


  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    bio: "",
    profilePicture: null,
    coverPicture: null
  });

  const handleChange = (e) => {
    if (e.target.type === "file") {
      setForm({ ...form, [e.target.name]: e.target.files[0] });
    } else {
      setForm({ ...form, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("firstname", form.firstname);
      formData.append("lastname", form.lastname);
      formData.append("email", form.email);
      formData.append("password", form.password);
      formData.append("bio", form.bio);
      formData.append("profilePicture", form.profilePicture);
      formData.append("coverPicture", form.coverPicture);

      const res = await axios.post(
  `${API_BASE_URL}/userRegister`,
  formData,
  {
    withCredentials: true,
  }
);

      alert(res.data.message);
      localStorage.setItem("currentUser", JSON.stringify(res.data.user));
      navigate("/dashboard", { state: { user: res.data.user } });

    } catch (err) {
      alert(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen flex flex-col items-center">

      <h1 className="text-blue-600 text-5xl font-bold mt-8">facebook</h1>

      <div className="bg-white shadow-xl rounded-xl p-6 w-[430px] mt-6">
        <h2 className="text-3xl font-bold">Create a new account</h2>
        <p className="text-gray-500 mb-4">It’s quick and easy.</p>
        <hr className="mb-4" />

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 gap-3">
            <input
              name="firstname"
              placeholder="First name"
              onChange={handleChange}
              className="w-full p-3 border rounded mb-3"
              required
            />

            <input
              name="lastname"
              placeholder="Last name"
              onChange={handleChange}
              className="w-full p-3 border rounded mb-3"
              required
            />
          </div>

          <input
            name="email"
            placeholder="Email"
            onChange={handleChange}
            className="w-full p-3 border rounded mb-3"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full p-3 border rounded mb-3"
            required
          />

          <textarea
            name="bio"
            placeholder="Bio"
            onChange={handleChange}
            className="w-full p-3 border rounded mb-3"
            required
          />
<input
  type="file"
  accept="image/*"
  name="profilePicture"
  onChange={handleChange}
  className="w-full mb-3"
  required
/>

          <input
  type="file"
  accept="image/*"
  name="coverPicture"
  onChange={handleChange}
  className="w-full mb-4"
  required
/>

          <button className="w-full bg-green-500 text-white p-3 rounded font-bold text-lg">
            Sign Up
          </button>
        </form>

        <p className="text-center mt-4 text-blue-600">
          <Link to="/login">Already have an account?</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
