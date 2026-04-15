"use client";

import { useForm } from "react-hook-form";
import { Button } from "@/components/common/Button";
import { Input } from "@/components/common/Input";
import { useUserStore } from "@/lib/store";
import { useRouter } from "next/navigation";

type LoginForm = {
  email: string;
  password: string;
};

export default function LoginPage() {
  const router = useRouter();
  const setCurrentUser = useUserStore((state) => state.setCurrentUser);
  const { register, handleSubmit } = useForm<LoginForm>({
    defaultValues: {
      email: "demo@quantedge.dev",
      password: "password",
    },
  });

  const onSubmit = (values: LoginForm) => {
    setCurrentUser({
      id: "demo-user",
      email: values.email,
      displayName: "Demo Trader",
      tier: "free",
    });
    router.push("/dashboard");
  };

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold text-text-primary">Sign in</h1>
      <form className="space-y-3" onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-1">
          <label htmlFor="email" className="text-xs text-text-secondary">
            Email
          </label>
          <Input id="email" type="email" {...register("email")} required />
        </div>
        <div className="space-y-1">
          <label htmlFor="password" className="text-xs text-text-secondary">
            Password
          </label>
          <Input id="password" type="password" {...register("password")} required />
        </div>
        <Button type="submit" className="w-full">
          Sign in
        </Button>
      </form>
    </div>
  );
}
