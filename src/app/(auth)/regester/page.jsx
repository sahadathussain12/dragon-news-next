"use client";

import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const RegesterPage = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleSubmitFun = async (formData) => {
    const { data, error } = await authClient.signUp.email({
      name: formData.name,
      email: formData.email,
      password: formData.password,
      image: formData.photoURL,
    });

    if (error) {
      alert(error.message);
      return;
    }

    alert("Sign Up Successful!");
    router.push("/");
  };

  return (
    <div className="min-h-[80vh] max-w-4xl mx-auto bg-slate-100 flex items-center justify-center p-4">
      <div className="w-[500px] h-[700px] max-w-3xl bg-white rounded-2xl shadow-2xl p-10">
        <h2 className="text-4xl font-bold text-center mb-2">
          Create Account
        </h2>

        <p className="text-center text-gray-500 mb-8">
          Register a new account
        </p>

        <form
          onSubmit={handleSubmit(handleSubmitFun)}
          className="space-y-5"
        >
          {/* Name */}
          <div>
            <label className="font-semibold mb-2 block">
              Your Name
            </label>

            <input
              type="text"
              placeholder="Enter your full name"
              className="input input-bordered w-full h-14"
              {...register("name", {
                required: "Name is required",
              })}
            />

            {errors.name && (
              <p className="text-red-500 mt-2">
                {errors.name.message}
              </p>
            )}
          </div>

          {/* Photo URL */}
          <div>
            <label className="font-semibold mb-2 block">
              Photo URL
            </label>

            <input
              type="url"
              placeholder="Enter photo URL"
              className="input input-bordered w-full h-14"
              {...register("photoURL", {
                required: "Photo URL is required",
              })}
            />

            {errors.photoURL && (
              <p className="text-red-500 mt-2">
                {errors.photoURL.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="font-semibold mb-2 block">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              className="input input-bordered w-full h-14"
              {...register("email", {
                required: "Email is required",
              })}
            />

            {errors.email && (
              <p className="text-red-500 mt-2">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="font-semibold mb-2 block">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className="input input-bordered w-full h-14 pr-12"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message:
                      "Password must be at least 6 characters",
                  },
                })}
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
              >
                {showPassword ? (
                  <FaEyeSlash size={20} />
                ) : (
                  <FaEye size={20} />
                )}
              </button>
            </div>

            {errors.password && (
              <p className="text-red-500 mt-2">
                {errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="btn btn-neutral w-full h-14"
          >
            Register
          </button>
        </form>

        <p className="text-center mt-6">
          Already have an account?{" "}
          <Link
            href="/loging"
            className="text-blue-600 font-semibold"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegesterPage;