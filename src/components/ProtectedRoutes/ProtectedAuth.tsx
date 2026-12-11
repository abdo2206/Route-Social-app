import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { UserContext } from "../../context/userContext";

export default function ProtectedAuth({
  children,
}: {
  children: React.ReactNode;
}) {
  const { token } = useContext(UserContext) as { token: string | null };

  if (!token) {
    return children;
  }

  return <Navigate to="/" replace />;
}
