import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { apiClient } from "./apiConfig";

export const useLogin = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (credentials) => {
      const formattedCredentials = {
        params: {
          db: "kowader17",
          login: credentials.login,
          password: credentials.password,
        },
      };

      return apiClient("/web/session/authenticate", {
        method: "POST",
        body: JSON.stringify(formattedCredentials),
      });
    },
    onSuccess: (data) => {
      console.log("✅ Logged in:", data);
      if (data.result) {
        toast.success("تم تسجيل الدخول بنجاح!");
        localStorage.setItem("user", JSON.stringify(data));
        queryClient.invalidateQueries({ queryKey: ["currentUser"] });
        navigate("/New-Leave");
      } else {
        toast.error(data.error.message);
      }
    },
    onError: (error) => {
      toast.error(error.message);
      console.error("Login error:", error);
    },
  });
};
