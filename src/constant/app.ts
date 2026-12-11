import type { ToastOptions } from "react-toastify";

export const BRAND_BLUE = "#032881";

export const SKELETON_THEME = {
  baseColor: "#e2e8f0",
  highlightColor: "#f8fafc",
} as const;

export const TOAST_CONFIG: ToastOptions = {
  position: "top-right",
  autoClose: 3000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
  theme: "light",
};
