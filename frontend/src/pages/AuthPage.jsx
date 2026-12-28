import React from "react";
import BrandingPanel from "../components/BrandingPanel";
import LoginForm from "../components/LoginForm";
import RegisterForm from "../components/RegisterForm";
import { Link } from "react-router";
import { Toaster } from "react-hot-toast";

const AuthPage = ({ mode }) => {
  const isLogin = mode === "login";

  return (
    <div className="min-h-screen bg-white font-sans text-zinc-900 lg:flex">
      {/* Left panel - branding */}
      <BrandingPanel />

      {/* Right panel - form */}
      <div className="flex min-h-screen flex-1 items-center justify-center px-6 py-12 sm:px-10">
        <div className="w-full max-w-sm">
          <div className="mb-8 text-center sm:text-left">
            <h1 className="mb-2 text-3xl font-semibold tracking-tight text-zinc-900">
              {isLogin ? "Sign In" : "Create an Account"}
            </h1>
            <p className="text-sm leading-6 text-zinc-500">
              {isLogin
                ? "Enter your credentials to access your website builder."
                : "Get started by entering your registration details."}
            </p>
          </div>

          <div className="mb-6">
            {isLogin ? <LoginForm /> : <RegisterForm />}
          </div>

          <p className="text-center text-sm text-zinc-500 sm:text-left">
            {isLogin ? (
              <>
                New to BuilderAI?{" "}
                <Link
                  className="font-medium text-zinc-900 transition-colors hover:text-zinc-600 hover:underline"
                  to="/register"
                >
                  Create an account
                </Link>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <Link
                  className="font-medium text-zinc-900 transition-colors hover:text-zinc-600 hover:underline"
                  to="/login"
                >
                  Log in here
                </Link>
              </>
            )}
          </p>
        </div>
      </div>

      <Toaster />
    </div>
  );
};

export default AuthPage;
