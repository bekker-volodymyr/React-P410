import { useForm, type SubmitHandler } from "react-hook-form";
import { useNavigate } from "react-router";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";

import { authApi } from "../api/authApi";
import { loginSchema, type LoginFormValues } from "../model/loginSchema";

export function LoginForm() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit: SubmitHandler<LoginFormValues> = async (data) => {
    try {
      const user = await authApi.login(data);
      queryClient.setQueryData(["currentUser"], user);
      navigate("/dashboard", { replace: true });
    } catch {
      setError("root", {
        message: "Не вдалось увійти. Перевірте пошту або пароль.",
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full max-w-md p-8 border-2 border-blue-500 bg-blue-300 flex flex-col gap-5 rounded-2xl"
    >
      <h2 className="text-2xl font-bold text-center text-white">
        Ласкаво просимо!
      </h2>

      {errors.root && (
        <p className="bg-rose-100 border border-rose-400 text-rose-700 px-3 py-2 rounded-xl text-sm font-medium text-center">
          {errors.root.message}
        </p>
      )}

      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="text-base font-bold text-white">
          E-mail:
        </label>
        <input
          type="email"
          id="email"
          className="w-full px-3 py-2 border border-blue-500 bg-blue-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
          {...register("email")}
        />
        {errors.email && (
          <p className="text-rose-700 text-sm font-bold">
            {errors.email.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="password" className="text-base font-bold text-white">
          Пароль:
        </label>
        <input
          type="password"
          id="password"
          className="w-full px-3 py-2 border border-blue-500 bg-blue-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
          {...register("password")}
        />
        {errors.password && (
          <p className="text-rose-700 text-sm font-bold">
            {errors.password.message}
          </p>
        )}
      </div>

      <button
        disabled={isSubmitting}
        type="submit"
        className="mt-2 flex justify-center items-center font-bold bg-blue-950 px-4 py-2.5 text-lg text-white rounded-xl hover:scale-[1.03] disabled:opacity-50 disabled:hover:scale-100 transition-all"
      >
        {isSubmitting ? <Loader2 className="animate-spin" /> : "Увійти"}
      </button>
    </form>
  );
}
