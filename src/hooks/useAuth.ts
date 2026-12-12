import { useMutation, useQueryClient } from "@tanstack/react-query";
import { login, signup } from "../services/auth";
import { TOAST_CONFIG } from "../constant/app";
import { toast } from "react-toastify";

export const useSignup = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (values: RegisterTypes) => signup(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toast.success("Signup successful!", TOAST_CONFIG);
    },
    onError: () => {
      toast.error("Signup failed. Please try again.", TOAST_CONFIG);
    },
  });
};

export const useLogin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (values: LoginTypes) => login(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toast.success("Login successful!", TOAST_CONFIG);
    },
    onError: () => {
      toast.error("Login failed. Please try again.", TOAST_CONFIG);
    },
  });
};
