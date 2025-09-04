import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/users/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (res.ok) {
        navigate("/login");
      } else {
        alert(data.message || "Signup failed ❌");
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
          CREATE AN ACCOUNT
        </h1>
      </div>

      <div className="flex flex-col justify-center mt-7">
        <p className="text-[13px] font-light">
          Please enter your details to sign up:
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col justify-center mt-2">
        <input
          type="text"
          name="firstName"
          value={form.firstName}
          onChange={handleChange}
          placeholder="First name"
          className="border p-2 w-80 hover:border-gray-400 text-[13px] font-light mt-3"
          required
        />

        <input
          type="text"
          name="lastName"
          value={form.lastName}
          onChange={handleChange}
          placeholder="Last name"
          className="border p-2 w-80 hover:border-gray-400 text-[13px] font-light mt-3"
        />

        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email address"
          className="border p-2 w-80 hover:border-gray-400 text-[13px] font-light mt-3"
          required
        />

        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Password"
          className="border p-2 w-80 hover:border-gray-400 text-[13px] font-light mt-3"
          required
        />

        <button
          type="submit"
          className="border p-2 w-80 text-center bg-black text-white text-[13px] font-semibold mt-5 hover:bg-white hover:text-black transition"
          style={{ fontFamily: "Michroma, sans-serif" }}
        >
          SIGN UP
        </button>
      </form>

      <div>
        <p className="text-[13px] font-light mt-3">
          Registered?
          <span className="cursor-pointer" onClick={() => navigate("/login")}>
            {" "}
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default Signup;
