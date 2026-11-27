"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, Eye, EyeOff, LockKeyhole } from "lucide-react";
import { useI18n } from "@/i18n/use-i18n";
import { createSession } from "@/lib/auth-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/feedback";

const schema = z.object({ email: z.string().email("Введите корректный email"), password: z.string().min(1, "Введите пароль") });
type LoginData = z.infer<typeof schema>;

/** Sign in with administrator-provisioned credentials or open the explicit demo workspace. */
export function LoginForm({ demo }: { demo: boolean }) {
  const { t } = useI18n();
  const router = useRouter();
  const [error, setError] = useState("");
  const [visible, setVisible] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginData>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "" },
  });

  async function handleLogin(data: LoginData) {
    setError("");
    try {
      const result = await createSession(data);
      if (!result.ok) {
        setError(result.error.message);
        return;
      }
      router.push("/");
      router.refresh();
    } catch {
      setError(t("Сервер недоступен. Попробуйте ещё раз"));
    }
  }

  return (
    <div className="motion w-full max-w-[25rem]">
      <div className="mb-5 flex size-12 items-center justify-center rounded-full border border-dashed border-[hsl(var(--color-decoration))]">
        <LockKeyhole className="size-5" aria-hidden="true" />
      </div>
      <h1 className="page-title">{t("С возвращением")}</h1>
      <p className="mb-7 mt-3 text-base text-muted-foreground">
        {demo ? t("Откройте демопространство и познакомьтесь с возможностями Evo ERP.") : t("Войдите, чтобы продолжить работу с вашей командой.")}
      </p>
      {demo ? (
        <>
          <div className="mb-5 rounded-inset bg-muted p-4">
            <p className="text-sm font-medium">{t("Evo Studio · демопространство")}</p>
            <p className="mt-2 text-sm text-muted-foreground">{t("Учебные данные, все пять модулей и сохранение изменений на этом компьютере.")}</p>
          </div>
          <Button asChild className="btn-glow w-full">
            <Link href="/">{t("Открыть демо")}<ArrowRight aria-hidden="true" /></Link>
          </Button>
          <p className="mt-5 text-center text-sm text-muted-foreground">{t("Деморежим включён владельцем установки.")}</p>
        </>
      ) : (
        <form onSubmit={handleSubmit(handleLogin)} noValidate className="space-y-5">
          <div>
            <label htmlFor="login-email" className="field-label">{t("Рабочий email")}</label>
            <Input id="login-email" type="email" autoComplete="username" placeholder={t("you@company.ru")} {...register("email")} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "login-email-error" : undefined} />
            {errors.email && <p id="login-email-error" className="mt-2 text-sm text-destructive">{t(errors.email.message)}</p>}
          </div>
          <div>
            <label htmlFor="login-password" className="field-label">{t("Пароль")}</label>
            <div className="relative">
              <Input id="login-password" type={visible ? "text" : "password"} autoComplete="current-password" className="pr-12" {...register("password")} aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? "login-password-error" : undefined} />
              <Button type="button" variant="ghost" size="icon" className="absolute right-0.5 top-0.5" aria-label={visible ? t("Скрыть пароль") : t("Показать пароль")} onClick={function handlePasswordVisibility() { setVisible(value => !value); }}>
                {visible ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
              </Button>
            </div>
            {errors.password && <p id="login-password-error" className="mt-2 text-sm text-destructive">{t(errors.password.message)}</p>}
          </div>
          {error && <p role="alert" className="rounded-field border border-destructive bg-muted p-3 text-sm">{t(error)}</p>}
          <Button type="submit" className="btn-glow w-full" disabled={isSubmitting}>{t("Войти в пространство")}{isSubmitting ? <Spinner /> : <ArrowRight aria-hidden="true" />}</Button>
          <p className="pt-2 text-center text-sm text-muted-foreground">{t("Доступ и восстановление пароля — через администратора.")}</p>
        </form>
      )}
    </div>
  );
}
