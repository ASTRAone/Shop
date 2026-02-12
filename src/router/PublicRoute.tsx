import { useLogin } from "@/features/auth/hooks/useLogin";
import type { TTokens } from "@/features/auth/types/types";
import { Navigate } from "react-router-dom";

interface PublicRouteProps {
  children: React.ReactNode;
}

export function PublicRoute({ children }: PublicRouteProps) {
  const { user } = useLogin();
  const tokensStable = JSON.parse(
    localStorage.getItem("tokens") ?? "{}"
  ) as TTokens;

  if (tokensStable.accessToken ?? user) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}
