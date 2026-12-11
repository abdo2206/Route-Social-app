import { Link, useNavigate } from "react-router-dom";
import { LuEye, LuEyeOff, LuUserPlus } from "react-icons/lu";
import logo from "../../assets/routeLogo.png";
import { useForm } from "react-hook-form";
import { SIGNUP_FIELDS } from "../../constant/FormFields";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { useContext, useState } from "react";
import axios from "axios";
import axiosinstance from "../../Axios/Axiosinstance";
import { FaSpinner } from "react-icons/fa";
import { UserContext } from "../../context/userContext";
import { setTokenStorage } from "../../utils/storage";
import {
  signupSchema,
  type SignupInput,
  type SignupOutput,
} from "../../utils/validators";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { setToken } = useContext(UserContext) as {
    setToken: (token: string) => void;
  };
  const navigate = useNavigate();

  const form = useForm<SignupInput, unknown, SignupOutput>({
    defaultValues: {
      name: "",
      username: "",
      email: "",
      dateOfBirth: "",
      gender: "",
      password: "",
      rePassword: "",
    },
    resolver: zodResolver(signupSchema),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = form;

  const handleRegister = async (values: RegisterTypes) => {
    try {
      setIsLoading(true);
      const { data } = await axiosinstance.post("/users/signup", values,{
        headers: { "Content-Type": "application/json" },
      });
      setTokenStorage(data.data.token);
      setToken(data.data.token);

      toast.success(data.message, {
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
      toast.error(message ?? "Registration failed. Please try again.", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
      console.error("Error during registration:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-64px)] items-center justify-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-sm">
        <div className="rounded-xl border border-[#E5EAF2] bg-white p-8">
          <div className="mb-7 text-center">
            <div className="flex justify-center">
              <img src={logo} alt="RouteLogo" className="h-15" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900">
              Create account
            </h1>
            <p className="mt-1 text-sm text-slate-500">Join Route in seconds</p>
          </div>

          <form onSubmit={handleSubmit(handleRegister)} className="space-y-4">
            {SIGNUP_FIELDS.map((field) => (
              <div key={field.id}>
                <label
                  htmlFor={field.id}
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  {field.label}
                </label>

                {field.type === "select" ? (
                  <select
                    {...register(field.id)}
                    id={field.id}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none transition-all focus:border-[#032881] focus:bg-white focus:ring-2 focus:ring-[#032881]/15"
                  >
                    {field.options?.map((opt) => (
                      <option
                        key={opt.value}
                        value={opt.value}
                        disabled={opt.value === ""}
                      >
                        {opt.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <div className="relative">
                    <input
                      {...register(field.id)}
                      id={field.id}
                      type={
                        showPassword && field.id === "password"
                          ? "text"
                          : field.type
                      }
                      placeholder={field.placeholder}
                      autoComplete={field.autoComplete}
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
                )}
              </div>
            ))}

            <button
              type="submit"
              disabled={isLoading}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-[#032881] py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#062F96] focus:outline-none focus:ring-2 focus:ring-[#032881]/40 focus:ring-offset-2"
            >
              {isLoading ? (
                <>
                  <span className="animate-spin text-2xl">
                    <FaSpinner />
                  </span>
                </>
              ) : (
                <>
                  <LuUserPlus className="h-4 w-4" />
                  Create Account
                </>
              )}
            </button>
          </form>
        </div>

        {/* Footer */}
        <p className="mt-5 text-center text-sm text-slate-500">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-[#032881] hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
