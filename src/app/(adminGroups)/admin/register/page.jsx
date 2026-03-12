"use client";

import axios from "axios";
import Link from "next/link";
import {useState} from "react";

export default function AdminRegister() {
  const [form, setform] = useState({name:"", age:"", email:""})

const saveData = async (e) => {
  e.preventDefault();

  // 🔴 AGE VALIDATION
  if (isNaN(form.age) || form.age.trim() === "") {
    alert("Age must be a number");
    return;
  }

  try {
    await axios.post("http://localhost:5000/students", {
      ...form,
      age: Number(form.age), // number me convert
    });
    alert("Saved Successfully");
  } catch (err) {
    alert(err.response?.data?.message || "Already Email Exist!");
  }
};


  const handle = async (e)=>{
     setform({...form, [e.target.name]: e.target.value,})
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white w-full max-w-md p-8 rounded-xl shadow-lg">

        <h2 className="text-2xl font-bold text-center mb-6">
          Admin Registration
        </h2>

        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">
              Name
            </label>
            <input
              type="text"
              placeholder="Admin Name"
              className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-orange-500"
              name="name"
              onChange={handle}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="admin@email.com"
              className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-orange-500"
              name="email"
              onChange={handle}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Age
            </label>
            <input
              type="age"
              placeholder="••••••••"
              className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-orange-500"
              name="age"
              onChange={handle}
            />
          </div>

          <button
            onClick={saveData}
            type="submit"
            className="w-full bg-[#ff7b00] text-white py-2 rounded-lg font-semibold hover:bg-orange-600 transition"
          >
            Register
          </button>
        </form>

        <p className="text-center text-sm mt-4">
          Already have an account?{" "}
          <Link href="/admin/login" className="text-[#ff7b00] font-semibold">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
