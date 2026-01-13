import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { loginUser } from "../features/auth/authSlice";

const Login = () => {
  const { user, isLoading, isError, message } = useSelector(
    (state) => state.auth
  );
  const dispatch = useDispatch();

  const [formData, setFormdata] = useState({
    email: "",
    password: "",
  });

  const { email, password } = formData;

  const handleChange = (e) => {
    setFormdata({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginUser(formData));
  };

  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate("/");
    }

    if (isError && message) {
      toast.error(message, {
        position: "top-right", // Position of the toast
        autoClose: 3000, // Auto close in 3 seconds
        hideProgressBar: false, // Show progress bar
        closeOnClick: true, // Close on click
        pauseOnHover: true, // Pause on hover
        draggable: true, // Allow dragging the toast
        theme: "colored", // Themed toast
      });
    }
  }, [user, isLoading, isError, message]);

  if (isLoading) {
    return <h1>Loading....</h1>;
  }

  return (
    <div className="dark">
      <div className="flex items-center justify-center h-screen dark:bg-gray-900">
        <form
          onSubmit={handleSubmit}
          className="shadow-xl bg-slate-200 rounded-lg p-8 w-96"
        >
          <h2 className="text-2xl font-bold text-center text-emerald-500 mb-6">
            Login here..
          </h2>

          {/* Gmail */}
          <div className="mb-4">
            <label
              htmlFor="gmail"
              className="block text-gray-700 font-semibold mb-2"
            >
              Gmail
            </label>
            <input
              type="email"
              placeholder="Enter your Gmail"
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              name="email"
              value={email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password */}
          <div className="mb-4">
            <label
              htmlFor="password"
              className="block text-gray-700 font-semibold mb-2"
            >
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              name="password"
              value={password}
              onChange={handleChange}
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-emerald-500 text-white py-2 px-4 rounded hover:bg-emerald-600 transition duration-300"
          >
            Sing in
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;