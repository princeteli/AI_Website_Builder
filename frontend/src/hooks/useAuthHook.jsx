import { useState } from "react";
import { useForm } from "react-hook-form";
import api from "../api/api";
import { useAppContext } from "../context/AppContext";
import toast  from "react-hot-toast";
import { useNavigate } from "react-router";

const useAuthHook = () => {
  const navigate = useNavigate();

  const { setUser } = useAppContext();
  const {
    handleSubmit,
    register,
    formState: { errors },
    reset,
  } = useForm();

  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async ({ email, password }) => {
    try {
      const { data } = await api.post("/api/auth/login", { email, password });
      setUser(data.user);
      toast.success("wel-come back");
      reset()
      navigate("/");
    } catch (error) {
      console.error("user login error", error);
      const errMsg = err?.response?.data?.error || "Invalid email or password";
      toast.error(errMsg);
      throw new Error(errMsg);
    }
  };

  const handleRegister = async ({ name, email, password }) => {
   try {
      const { data } = await api.post("/api/auth/register", {name, email, password });
      setUser(data.user);
      toast.success("Account created successfully!");
      reset()
      navigate("/");
    } catch (error) {
      console.error("user register error", error);
      const errMsg = err?.response?.data?.error || "Registration failed.";
      toast.error(errMsg);
      throw new Error(errMsg);
    }
  };

  return {
    handleLogin,
    handleSubmit,
    register,
    handleRegister,
    errors,
    showPassword,
    setShowPassword,
  };
};

export default useAuthHook;
