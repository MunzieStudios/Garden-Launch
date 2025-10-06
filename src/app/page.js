'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";  // Importing from next/navigation
import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  const router = useRouter();  // Create an instance of the router

  // Form state
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Redirect to the dashboard page
    router.push("/dashboard");  // Navigates to /dashboard after form submission
  };

  return (
    <div>
      <div className="container">
        <div className="col1">
          <Image
            src="/TomatoCharacter2.0.png"
            width={200}
            height={200}
            alt="Tomato"
          />
        </div>
        <div className="col2">
          <form onSubmit={handleSubmit}>
            <h1>Sign Up</h1>
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              value={formData.firstName}
              onChange={handleInputChange}
            />
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={handleInputChange}
            />
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={formData.username}
              onChange={handleInputChange}
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleInputChange}
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleInputChange}
            />
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleInputChange}
            />
            <button type="submit">Sign Up</button>
          </form>
        </div>
      </div>
    </div>
  );
}
