import React from "react";
import useAuthHook from "../hooks/useAuthHook";
import { EyeIcon, EyeOffIcon } from "lucide-react";

const LoginForm = () => {
  const {
    errors,
    handleLogin,
    handleSubmit,
    register,
    setShowPassword,
    showPassword,
  } = useAuthHook();

  return (
    <form
      onSubmit={handleSubmit(handleLogin)}
      className="mx-auto flex w-full max-w-md flex-col gap-6 rounded-xl bg-white px-7 py-8"
    >

      <div className="flex flex-col gap-1">
        <label
          htmlFor="email"
          className="text-xs font-medium uppercase tracking-[0.18em] text-gray-400"
        >
          Email Address
        </label>
        <input
          id="email"
          {...register("email", {
            required: "Email is required",
            minLength: {
              value: 5,
              message: "Email must be at least 5 characters",
            },
            maxLength: {
              value: 254,
              message: "Email must be no more than 254 characters",
            },
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Please enter a valid email address",
            },
          })}
          type="email"
          placeholder="lou@alexandria.com"
          className="w-full border-0 border-b border-gray-800 px-0 py-2 text-sm text-gray-900 outline-none transition placeholder:text-gray-300 focus:border-gray-900 focus:ring-0"
        />
        {errors.email && (
          <p role="alert" className="text-sm text-red-600">
            {errors.email.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <label
          htmlFor="password"
          className="text-xs font-medium uppercase tracking-[0.18em] text-gray-400"
        >
          Password
        </label>
        <div className="relative">
          <input
            id="password"
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 8,
                message: "Password must be at least 8 characters",
              },
              maxLength: {
                value: 18,
                message: "Password must be no more than 18 characters",
              },
            })}
            type={showPassword ? "text" : "password"}
            placeholder="••••••••"
            className="w-full border-0 border-b border-gray-200 px-0 py-2 pr-10 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-gray-900 focus:ring-0"
          />
          <button
            type="button"
            aria-label={showPassword ? "Hide password" : "Show password"}
            onClick={() => setShowPassword((value) => !value)}
            className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-300 transition hover:text-gray-600"
          >
            {showPassword ? (
              <EyeIcon className="h-5 w-5" />
            ) : (
              <EyeOffIcon className="h-5 w-5" />
            )}
          </button>
        </div>
        {errors.password && (
          <p role="alert" className="text-sm text-red-600">
            {errors.password.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="mt-2 rounded-lg bg-gray-900 px-4 py-3 font-medium text-white transition hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-300"
      >
        Log In
      </button>
    </form>
  );
};

export default LoginForm;
