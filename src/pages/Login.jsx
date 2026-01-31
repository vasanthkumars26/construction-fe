import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { auth, provider } from "../config/firebase";

const Login = () => {
  const location = useLocation();
  const passedname = location.state?.name || "";
  const navigate = useNavigate();

  const [name, setName] = useState(passedname);
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
    auth.onAuthStateChanged((user) => {
      if (user) navigate("/home");
    });
  }, [navigate]);

  const handlelogin = (e) => {
    e.preventDefault();
    signInWithEmailAndPassword(auth, email, pass)
      .then(() => navigate("/home"))
      .catch(() => setErr("Invalid email or password"));
  };

  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, provider);
      navigate("/home");
    } catch (error) {
      setErr("Google sign-in failed");
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="max-w-5xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden grid md:grid-cols-2">

        {/* LEFT IMAGE */}
        <div className="hidden md:block relative">
          <img
            src="https://www.hashmicro.com/id/blog/wp-content/uploads/2019/11/Hal-Penting-Yang-Perlu-Diketahui-Tentang-Pajak-Jasa-Konstruksi.jpg"
            alt="Construction Site"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex items-end p-8">
            <h2 className="text-white text-3xl font-bold leading-snug">
              Building the Future, <br /> One Project at a Time
            </h2>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="p-8 md:p-12 flex items-center">
          <form onSubmit={handlelogin} className="w-full space-y-6">
            <h2 className="text-3xl font-bold text-gray-800">
              Welcome Back !!
            </h2>
            <p className="text-gray-500">
              Login to manage your construction projects
            </p>

            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Name
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                type="text"
                placeholder="Your name"
                required
                className="w-full rounded-xl p-3 border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Email
              </label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                placeholder="your@email.com"
                required
                className="w-full rounded-xl p-3 border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Password
              </label>
              <input
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                type="password"
                placeholder="••••••••"
                required
                className="w-full rounded-xl p-3 border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            {err && (
              <p className="text-red-500 text-sm font-medium">{err}</p>
            )}

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-full font-semibold transition"
            >
              Login
            </button>

            {/* Divider */}
            <div className="flex items-center gap-3">
              <hr className="flex-1 border-gray-300" />
              <span className="text-gray-500 text-sm">or</span>
              <hr className="flex-1 border-gray-300" />
            </div>

            {/* Google Login */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="w-full border border-gray-300 py-3 rounded-full font-medium text-gray-700 hover:bg-gray-50 transition"
            >
              Sign in with Google
            </button>

            <p className="text-sm text-center text-gray-600">
              Don’t have an account?{" "}
              <Link
                to="/signup"
                className="text-blue-600 font-semibold hover:underline"
              >
                Register here
              </Link>
            </p>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Login;
