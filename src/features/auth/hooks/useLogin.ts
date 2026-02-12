import { useMutation, useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { authApi } from "../api/auth.api";

export const useLogin = () => {
  const navigate = useNavigate();

  const userQuery = useQuery({
    queryKey: ["auth", "user"],
    queryFn: authApi.user,
  });

  const loginMutation = useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      toast.success(`Добро пожаловать, ${data.firstName}!`);
      navigate("/dashboard");
    },
    onError: (error: any) => {
      toast.error(error.message || "Ошибка входа");
    },
  });

  return {
    login: loginMutation.mutateAsync,
    isPending: loginMutation.isPending,

    user: userQuery.data,
    isAuthenticated: !!userQuery.data,
  };
};
