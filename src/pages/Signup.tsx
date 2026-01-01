import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/api";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
    fullName: "",
    gender: "female",
    mobile: "",
    address: "",
    role: "user",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!form.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!form.username.includes("@"))
      newErrors.username = "Enter a valid email";
    if (form.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    if (form.mobile.length < 8)
      newErrors.mobile = "Enter a valid mobile number";
    if (!form.address.trim()) newErrors.address = "Address is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submit = async (e: any) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);
      await registerUser(form);
      navigate("/login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 px-4">
      <div className="w-full max-w-md backdrop-blur-xl bg-white/90 rounded-2xl shadow-2xl p-8">
        <h2 className="text-3xl font-bold text-center text-gray-800">
          Create Account
        </h2>
        <p className="text-center text-gray-500 mb-8">
          Join us and start your journey
        </p>

        <form onSubmit={submit} className="space-y-5">
          {/* Full Name */}
          <div className="relative">
            <input
              className="auth-input peer"
              placeholder="Full Name"
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            />
            <label className="auth-label">Full Name</label>
            {errors.fullName && <p className="error-text">{errors.fullName}</p>}
          </div>

          {/* Email */}
          <div className="relative">
            <input
              className="auth-input peer"
              placeholder="Email"
              onChange={(e) => setForm({ ...form, username: e.target.value })}
            />
            <label className="auth-label">Email</label>
            {errors.username && <p className="error-text">{errors.username}</p>}
          </div>

          {/* Password */}
          <div className="relative">
            <input
              type="password"
              className="auth-input peer"
              placeholder="Password"
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            <label className="auth-label">Password</label>
            {errors.password && <p className="error-text">{errors.password}</p>}
          </div>

          {/* Mobile */}
          <div className="relative">
            <input
              className="auth-input peer"
              placeholder="Mobile"
              onChange={(e) => setForm({ ...form, mobile: e.target.value })}
            />
            <label className="auth-label">Mobile</label>
            {errors.mobile && <p className="error-text">{errors.mobile}</p>}
          </div>

          {/* Address */}
          <div className="relative">
            <input
              className="auth-input peer"
              placeholder="Address"
              onChange={(e) => setForm({ ...form, address: e.target.value })}
            />
            <label className="auth-label">Address</label>
            {errors.address && <p className="error-text">{errors.address}</p>}
          </div>

          {/* Gender */}
          <select
            className="auth-input"
            value={form.gender}
            onChange={(e) => setForm({ ...form, gender: e.target.value })}
          >
            <option value="female">Female</option>
            <option value="male">Male</option>
          </select>

          {/* Button */}
          <button
            disabled={loading}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600
              text-white font-semibold py-3 rounded-lg shadow-lg
              hover:opacity-90 transition disabled:opacity-50"
          >
            {loading ? "Creating account..." : "Sign Up"}
          </button>
        </form>

        <p className="text-sm text-center text-gray-600 mt-6">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-indigo-600">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
