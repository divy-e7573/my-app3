"use client";

import { useState } from "react";

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    password: ""
  });

  const [message, setMessage] = useState("");

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const data = await response.json();

      setMessage(data.message);

      if (response.ok) {
        setForm({
          name: "",
          email: "",
          phone: "",
          course: "",
          password: ""
        });
      }
    } catch (error) {
      setMessage("Something went wrong!");
    }
  }

  return (
    <div className="registration">
      <h1>Student Registration</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          name="phone"
          placeholder="Enter Phone Number"
          value={form.phone}
          onChange={handleChange}
          pattern="[0-9]{10}"
          required
        />

        <select
          name="course"
          value={form.course}
          onChange={handleChange}
          required
        >
          <option value="">Select Course</option>
          <option value="BCA">BCA</option>
          <option value="MCA">MCA</option>
          <option value="BTech">B.Tech</option>
          <option value="MTech">M.Tech</option>
        </select>

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={form.password}
          onChange={handleChange}
          minLength={8}
          required
        />

        <button type="submit">Register</button>

      </form>

      <p>{message}</p>
    </div>
  );
}

//  