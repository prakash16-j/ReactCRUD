import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
    avatar: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, password, role } = form;
    if (name && email && password && role) {
      alert("Sign up successful! You can now log in.");
      // No redirect — stays on the Sign Up page
    } else {
      alert("Please fill in all required fields.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="w-[340px] p-6 rounded-lg bg-gray-900 shadow-lg">
        <h2 className="text-3xl font-bold text-yellow-400 text-center mb-6">Sign Up</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={form.name}
            onChange={handleChange}
            className="w-full p-2 rounded bg-gray-800 text-white placeholder-gray-400 border border-yellow-400"
            required
          />

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Enter email"
            value={form.email}
            onChange={handleChange}
            className="w-full p-2 rounded bg-gray-800 text-white placeholder-gray-400 border border-yellow-400"
            required
          />

          {/* Password */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Enter password"
              value={form.password}
              onChange={handleChange}
              className="w-full p-2 rounded bg-gray-800 text-white placeholder-gray-400 border border-yellow-400"
              required
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-2 cursor-pointer text-yellow-400 text-sm"
            >
              {showPassword ? "Hide" : "Show"}
            </span>
          </div>

          {/* Role Dropdown */}
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className="w-full p-2 rounded bg-gray-800 text-white border border-yellow-400"
            required
          >
            <option value="">Select role</option>
            <option value="student">Student</option>
            <option value="mentor">Mentor</option>
            <option value="admin">Admin</option>
          </select>

          {/* Avatar URL */}
          <input
            type="text"
            name="avatar"
            placeholder="Enter avatar url"
            value={form.avatar}
            onChange={handleChange}
            className="w-full p-2 rounded bg-gray-800 text-white placeholder-gray-400 border border-yellow-400"
          />

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 px-4 rounded transition duration-200"
          >
            Sign Up
          </button>
        </form>

        {/* Login Link */}
        <p className="mt-4 text-center text-sm text-gray-300">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/signin")}
            className="text-yellow-400 cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default Signup;
