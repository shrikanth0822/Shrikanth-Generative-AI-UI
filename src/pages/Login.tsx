// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import AuthLayout from "../components/AuthLayout";
// import { loginUser } from "../services/api";

// export default function Login() {
//   const navigate = useNavigate();
//   const [data, setData] = useState({ username: "", password: "" });

//   const submit = async (e: any) => {
//     e.preventDefault();
//     const res = await loginUser(data);
//     console.log("Login response:", res);

//     localStorage.setItem("role", res.userDetails?.user?.role);
//     localStorage.setItem("user", JSON.stringify(res.userDetails.user));

//     navigate(res?.userDetails?.user?.role === "admin" ? "/admin" : "/user");
//   };
//   return (
//     <AuthLayout title="Login">
//       <form
//         onSubmit={submit}
//         style={{ display: "flex", gap: 12, flexDirection: "column" }}
//       >
//         <input
//           placeholder="Email"
//           onChange={(e) => setData({ ...data, username: e.target.value })}
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           onChange={(e) => setData({ ...data, password: e.target.value })}
//         />
//         <button>Login</button>
//       </form>
//     </AuthLayout>
//   );
// }

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/api";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!form.username.includes("@"))
      newErrors.username = "Please enter a valid email address";

    // if (form.password.length < 6)
    //   newErrors.password = "Password must be at least 6 characters";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submit = async (e: any) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);
      const res = await loginUser(form);

      // store user details
      localStorage.setItem("role", res.userDetails.user.role);
      localStorage.setItem("user", JSON.stringify(res.userDetails.user));

      navigate(res.userDetails.user.role === "admin" ? "/admin" : "/user");
    } catch (err: any) {
      setErrors({
        general: "Invalid email or password. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center
      bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 px-4"
    >
      <div
        className="w-full max-w-md backdrop-blur-xl bg-white/90
        rounded-2xl shadow-2xl p-8"
      >
        <h2 className="text-3xl font-bold text-center text-gray-800">
          Welcome Back
        </h2>

        <p className="text-center text-gray-500 mb-8">Login to continue</p>

        {errors.general && (
          <div className="mb-4 p-3 rounded-lg bg-red-100 text-red-700 text-sm">
            {errors.general}
          </div>
        )}

        <form onSubmit={submit} className="space-y-5">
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

          {/* Button */}
          <button
            disabled={loading}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600
              text-white font-semibold py-3 rounded-lg shadow-lg
              hover:opacity-90 transition disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="text-sm text-center text-gray-600 mt-6">
          Don’t have an account?{" "}
          <Link
            to="/signup"
            className="font-semibold text-indigo-600 hover:underline"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
