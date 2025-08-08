"use client";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";

import { useTranslations } from 'next-intl';


import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { registerUser } from "@/lib/actions/auth.actions";

type FormType = "sign-in" | "sign-up";


const authFormSchema = (formType: FormType) =>
  z.object({
    email: z.string().email("Invalid email"),
    name:
      formType === "sign-up"
        ? z.string().min(2, "Name too short").max(50, "Name too long")
        : z.string().optional(),
    password: z.string().min(6, "Password must be at least 6 characters"),
  });

export default function AuthForm({ type }: { type: FormType }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const formSchema = authFormSchema(type);
  const t = useTranslations('AuthForm');

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", password: "" },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setError("");

    if (type === "sign-up") {
      try {
        await registerUser(values.name || "", values.email, values.password);
        const res = await signIn("credentials", {
          email: values.email,
          password: values.password,
          redirect: false,
        });

        if (res?.error) {
          setError("Failed to sign in after registration");
        } else {
          router.push("/dashboard");
        }
      } catch (err: any) {
        setError(err.message || "Registration failed");
      }
    } else {
      const res = await signIn("credentials", {
        email: values.email,
        password: values.password,
        redirect: false,
      });

      if (res?.error) {
        setError("Invalid email or password");
      } else {
        router.push("/dashboard");
      }
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="max-w-md mx-auto mt-12 space-y-4">
        <h1 className="text-2xl font-semibold text-center mb-4">
          {type === "sign-in" ? t("sign-in") : t("sign-up")}
        </h1>

        {type === "sign-up" && (
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("name")}</FormLabel>
                <FormControl>
                  <Input placeholder={t("placeholderName")} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("email")}</FormLabel>
              <FormControl>
                <Input placeholder={t("placeholderEmail")} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("password")}</FormLabel>
              <FormControl>
                <Input type="password" placeholder={t("placeholderPassword")} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <Button type="submit" className="w-full">
          {type === "sign-in" ? t("sign-in") : t("sign-up")}
        </Button>

        <div className="text-center text-sm mt-4">
          {type === "sign-in" ? t("haven't") : t("have")}{" "}
          <Link href={type === "sign-in" ? "/sign-up" : "/sign-in"} className="text-blue-600 hover:underline">
            {type === "sign-in" ? t("sign-up") : t("sign-in")}
          </Link>
        </div>
      </form>
    </Form>
  );
}
