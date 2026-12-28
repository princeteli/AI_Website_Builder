import React from "react";
import useAuthHook from "../hooks/useAuthHook";

const EyeIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
    <path d="M2.75 12s3.5-5.25 9.25-5.25S21.25 12 21.25 12 17.75 17.25 12 17.25 2.75 12 2.75 12Z" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="12" cy="12" r="2.75" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

const EyeOffIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
    <path d="m4 4 16 16M9.9 6.85A10.2 10.2 0 0 1 12 6.75c5.75 0 9.25 5.25 9.25 5.25a14.1 14.1 0 0 1-2.18 2.55M14.2 14.2a3 3 0 0 1-4.4-4.4M6.6 8.2A14 14 0 0 0 2.75 12S6.25 17.25 12 17.25c1.08 0 2.07-.19 2.97-.48" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const RegisterForm = () => {
  const {
    errors,
    handleRegister,
    handleSubmit,
    register,
    setShowPassword,
    showPassword,
  } = useAuthHook();

  return (
    <form
      onSubmit={handleSubmit(handleRegister)}
      className="mx-auto flex w-full max-w-md flex-col gap-6 bg-white px-5 py-8"
    >
      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="text-[13px] font-medium uppercase tracking-[0.08em] text-gray-400">
          Full Name
        </label>
        <input
          id="name"
          {...register("name", {
            required: "Name is required",
            minLength: { value: 2, message: "Name must be at least 2 characters" },
            maxLength: { value: 50, message: "Name must be no more than 50 characters" },
          })}
          type="text"
          placeholder="John Doe"
          className="w-full border-0 border-b border-gray-300 px-0 pb-3 text-[15px] text-gray-900 outline-none placeholder:text-gray-400 focus:border-gray-900 focus:ring-0"
        />
        {errors.name && (
          <p role="alert" className="text-sm text-red-600">{errors.name.message}</p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="text-[13px] font-medium uppercase tracking-[0.08em] text-gray-400">
          Email Address
        </label>
        <input
          id="email"
          {...register("email", {
            required: "Email is required",
            minLength: { value: 5, message: "Email must be at least 5 characters" },
            maxLength: { value: 254, message: "Email must be no more than 254 characters" },
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Please enter a valid email address",
            },
          })}
          type="email"
          placeholder="johndoe@example.com"
          className="w-full border-0 border-b border-gray-300 px-0 pb-3 text-[15px] text-gray-900 outline-none placeholder:text-gray-400 focus:border-gray-900 focus:ring-0"
        />
        {errors.email && (
          <p role="alert" className="text-sm text-red-600">{errors.email.message}</p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="password" className="text-[13px] font-medium uppercase tracking-[0.08em] text-gray-400">
          Password
        </label>
        <div className="relative">
          <input
            id="password"
            {...register("password", {
              required: "Password is required",
              minLength: { value: 8, message: "Password must be at least 8 characters" },
              maxLength: { value: 18, message: "Password must be no more than 18 characters" },
            })}
            type={showPassword ? "text" : "password"}
            placeholder=""
            className="w-full border-0 border-b border-gray-300 px-0 pb-3 pr-10 text-[15px] text-gray-900 outline-none placeholder:text-gray-400 focus:border-gray-900 focus:ring-0"
          />
          <button
            type="button"
            aria-label={showPassword ? "Hide password" : "Show password"}
            onClick={() => setShowPassword((previous) => !previous)}
            className="absolute bottom-3 right-0 text-gray-400 transition hover:text-gray-600 focus:outline-none"
          >
            {showPassword ? <EyeIcon /> : <EyeOffIcon />}
          </button>
        </div>
        {errors.password && (
          <p role="alert" className="text-sm text-red-600">{errors.password.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="mt-2 rounded-md bg-gray-900 px-4 py-3 font-medium text-white transition hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-400"
      >
        Create Account
      </button>
    </form>
  );
};

export default RegisterForm;
