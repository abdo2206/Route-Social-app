import { zodResolver } from "@hookform/resolvers/zod";
import { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { FaSpinner } from "react-icons/fa";
import { LuEye, LuEyeOff, LuLock, LuX } from "react-icons/lu";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../../context/userContext";
import { useChangePassword } from "../../hooks/useProfile";
import {
  changePasswordSchema,
  type ChangePasswordInput,
} from "../../utils/validators";

interface ChangePasswordProps {
  onClose?: () => void;
}

const PASSWORD_FIELDS: {
  id: keyof ChangePasswordInput;
  label: string;
  placeholder: string;
  autoComplete: string;
}[] = [
  {
    id: "currentPassword",
    label: "Current password",
    placeholder: "Enter current password",
    autoComplete: "current-password",
  },
  {
    id: "newPassword",
    label: "New password",
    placeholder: "Enter new password",
    autoComplete: "new-password",
  },
  {
    id: "confirmPassword",
    label: "Confirm new password",
    placeholder: "Re-enter new password",
    autoComplete: "new-password",
  },
];

export default function ChangePassword({ onClose }: ChangePasswordProps) {
  const navigate = useNavigate();
  const context = useContext(UserContext);
  const [visibleFields, setVisibleFields] = useState<Record<string, boolean>>(
    {},
  );
  const { mutate: updatePassword, isPending } = useChangePassword();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ChangePasswordInput>({
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
    resolver: zodResolver(changePasswordSchema),
  });

  useEffect(() => {
    if (!onClose) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isPending) {
        onClose();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isPending, onClose]);

  const toggleVisibility = (id: string) => {
    setVisibleFields((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleClose = () => {
    if (isPending) return;
    if (onClose) {
      onClose();
    } else {
      navigate("/profile");
    }
  };

  const onSubmit = (values: ChangePasswordInput) => {
    updatePassword(
      {
        currentPassword: values.currentPassword,
        newPassword: values.newPassword,
      },
      {
        onSuccess: (res) => {
          const newToken = res?.data?.data?.token ?? res?.data?.token;
          if (newToken) {
            context?.setToken(newToken);
          }
          reset();
          if (onClose) {
            onClose();
          } else {
            navigate("/profile");
          }
        },
      },
    );
  };

  const card = (
    <div
      onClick={(e) => e.stopPropagation()}
      className="w-full max-w-md overflow-hidden rounded-xl border border-[#E5EAF2] bg-white shadow-lg"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#032881]/10 text-[#032881]">
            <LuLock className="h-4 w-4" />
          </span>
          <h2 className="text-base font-bold text-slate-900">
            Change Password
          </h2>
        </div>
        <button
          type="button"
          onClick={handleClose}
          disabled={isPending}
          aria-label="Close"
          className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-700 disabled:opacity-50"
        >
          <LuX className="h-4 w-4" />
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 p-5">
        {PASSWORD_FIELDS.map((field) => {
          const isVisible = Boolean(visibleFields[field.id]);
          const errorMessage = errors[field.id]?.message;

          return (
            <div key={field.id}>
              <label
                htmlFor={field.id}
                className="mb-1.5 block text-xs font-semibold text-slate-700 sm:text-sm"
              >
                {field.label}
              </label>
              <div className="relative">
                <input
                  id={field.id}
                  type={isVisible ? "text" : "password"}
                  placeholder={field.placeholder}
                  autoComplete={field.autoComplete}
                  disabled={isPending}
                  {...register(field.id)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 pr-10 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-[#032881] focus:bg-white focus:ring-2 focus:ring-[#032881]/15 disabled:opacity-60"
                />
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={() => toggleVisibility(field.id)}
                  aria-label={isVisible ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {isVisible ? (
                    <LuEyeOff className="h-4 w-4" />
                  ) : (
                    <LuEye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {errorMessage && (
                <p className="mt-1 text-xs text-rose-500">{errorMessage}</p>
              )}
            </div>
          );
        })}

        <div className="flex items-center justify-end gap-2.5 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={handleClose}
            disabled={isPending}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isPending}
            className="inline-flex items-center gap-2 rounded-xl bg-[#032881] px-5 py-2 text-xs font-semibold text-white shadow-xs transition-all hover:bg-[#062F96] active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPending ? (
              <>
                <FaSpinner className="h-3.5 w-3.5 animate-spin" />
                <span>Updating...</span>
              </>
            ) : (
              <span>Update Password</span>
            )}
          </button>
        </div>
      </form>
    </div>
  );

  if (!onClose) {
    return (
      <section className="flex min-h-[calc(100vh-64px)] items-center justify-center bg-slate-50 px-4 py-8">
        {card}
      </section>
    );
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Change password"
      onClick={handleClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
    >
      {card}
    </div>
  );
}
