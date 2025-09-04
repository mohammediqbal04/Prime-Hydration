import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (res.ok) {
        navigate("/");
      } else {
        alert(data.message || "Login failed ❌");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="mt-10">
        <h1
          className="font-semibold"
          style={{ fontFamily: "Michroma, sans-serif" }}
        >
          L O G I N
        </h1>
      </div>

      <div className="flex flex-col justify-center mt-7">
        <p className="text-[13px] font-light">
          Please enter your e-mail and password:
        </p>
      </div>

      {/* ✅ Added form wrapper */}
      <form onSubmit={handleSubmit} className="flex flex-col justify-center mt-2">
        <input
          type="email"
          placeholder="Email address"
          name="email"
          value={form.email}
          onChange={handleChange}
          className="border p-2 w-80 hover:border-gray-400 text-[13px] font-light mt-3"
          required
        />

        <input
          type="password"
          placeholder="Password"
          name="password"
          value={form.password}
          onChange={handleChange}
          className="border p-2 w-80 hover:border-gray-400 text-[13px] font-light mt-3"
          required
        />

        <button
          type="submit"
          className="border p-2 w-80 text-center bg-black text-white text-[13px] font-semibold mt-5 hover:bg-white hover:text-black transition"
          style={{ fontFamily: "Michroma, sans-serif" }}
        >
          L O G I N
        </button>
      </form>

      <div>
        <p className="text-[13px] font-light mt-3">
          Don't have an account?{" "}
          <span className="cursor-pointer" onClick={() => navigate("/signup")}>
            Sign Up
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
