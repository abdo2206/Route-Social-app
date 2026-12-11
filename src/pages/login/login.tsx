import { Link, useNavigate } from "react-router-dom";
import { LuEye, LuEyeOff, LuLogIn } from "react-icons/lu";
import { LOGIN_FIELDS } from "../../constant/FormFields";
import logo from "../../assets/routeLogo.png";
import { useForm } from "react-hook-form";
import axiosinstance from "../../Axios/Axiosinstance";
import { toast } from "react-toastify";
import { zodResolver } from "@hookform/resolvers/zod";
import { useContext, useState } from "react";
import { FaSpinner } from "react-icons/fa";
import { UserContext } from "../../context/userContext";
import { setTokenStorage, setUserProfileStorage } from "../../utils/storage";
import { loginSchema } from "../../utils/validators";
import axios from "axios";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { setToken, setUserProfile } = useContext(UserContext)!;
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(loginSchema),
  });

  const handleLogin = async (values: LoginTypes) => {
    try {
      setIsLoading(true);
      const { data } = await axiosinstance.post("/users/signin", values,{
        headers: { "Content-Type": "application/json" },
      });
      
      setTokenStorage(data.data.token);
      setUserProfileStorage(data.data.user);

      setToken(data.data.token);  
      setUserProfile(data.data.user);
      
      toast.success("Login successful", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
      navigate("/");
    } catch (error) {
      const message = axios.isAxiosError(error)
        ? error.response?.data?.message
        : undefined;
      toast.error(message || "Invalid email or password", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-64px)] items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-sm">
        {/* Card */}
        <div className="rounded-xl border border-[#E5EAF2] bg-white p-8">
          {/* Header */}
          <div className="mb-7 text-center">
            <div className="flex justify-center">
              <img src={logo} alt="RouteLogo" className="h-15" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900">Welcome back</h1>
            <p className="mt-1 text-sm text-slate-500">
              Sign in to your Route account
            </p>
          </div>

          <form onSubmit={handleSubmit(handleLogin)} className="space-y-4">
            {LOGIN_FIELDS.map((field) => (
              <div key={field.id}>
                <label
                  htmlFor={field.id}
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  {field.label}
                </label>
                <div className="relative">
                  <input
                    id={field.id}
                    type={
                      showPassword && field.id === "password"
                        ? "text"
                        : field.type
                    }
                    placeholder={field.placeholder}
                    autoComplete={field.autoComplete}
                    {...register(field.id)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-[#032881] focus:bg-white focus:ring-2 focus:ring-[#032881]/15"
                  />
                  {errors[field.id] && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors[field.id]?.message as string}
                    </p>
                  )}
                  {field.id === "password" && (
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      {showPassword ? (
                        <LuEyeOff className="h-4 w-4" />
                      ) : (
                        <LuEye className="h-4 w-4" />
                      )}
                    </button>
                  )}
                </div>
              </div>
            ))}

            <button
              type="submit"
              disabled={isLoading}
              className="mt-1 flex w-full items-center justify-center gap-2 rounded-lg bg-[#032881] py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#062F96] focus:outline-none focus:ring-2 focus:ring-[#032881]/40 focus:ring-offset-2"
            >
              {isLoading ? (
                <>
                  <span className="animate-spin text-2xl">
                    <FaSpinner />
                  </span>
                </>
              ) : (
                <>
                  <LuLogIn className="h-4 w-4" />
                  Sign In
                </>
              )}
            </button>
          </form>
        </div>

        {/* Footer */}
        <p className="mt-5 text-center text-sm text-slate-500">
          Don&apos;t have an account?{" "}
          <Link
            to="/signup"
            className="font-semibold text-[#032881] hover:underline"
          >
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}
