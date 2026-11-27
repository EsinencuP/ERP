import Link from "next/link";
import { ArrowUpRight, Box, CreditCard, FolderKanban, Users } from "lucide-react";
import { useI18n } from "@/i18n/use-i18n";
import { LoginForm } from "@/components/blocks/login-form";
import { isDemoMode } from "@/lib/auth";

export const dynamic = "force-dynamic";

const modules = [
  { icon: Users, label: "Клиенты и CRM" },
  { icon: CreditCard, label: "Финансы" },
  { icon: Box, label: "Склад" },
  { icon: FolderKanban, label: "Проекты" },
];

/** Render the sign-in page for the configured workspace mode. */
export default function LoginPage() {
  const { t } = useI18n();

  return (
    <main id="main-content" className="mx-auto grid min-h-dvh max-w-[100rem] gap-[var(--shell-gutter)] p-[var(--shell-gutter)] lg:grid-cols-[5fr_7fr]">
      <section className="sky motion hidden min-w-0 flex-col justify-between rounded-panel p-10 lg:flex xl:p-12">
        <p className="flex items-center gap-2.5 font-display text-xl font-medium">
          <span aria-hidden="true" className="status-dot text-[hsl(var(--color-scuti))]" />
          Evo ERP
        </p>
        <div className="my-auto py-12">
          <h2 className="max-w-[12ch] text-[clamp(2.75rem,5vw,5.5rem)] font-medium leading-[.98] tracking-[-.045em]">
            {t("Весь бизнес.")} {t("В одном")} {t("пространстве.")}
          </h2>
          <p className="mt-6 max-w-[40ch] text-base text-[hsl(var(--color-sky-muted))]">
            {t("Клиенты, финансы, команда и проекты — связаны между собой и всегда под рукой.")}
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-4 border-t border-[hsl(var(--color-sky-line))] pt-6">
          {modules.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2.5 text-sm text-[hsl(var(--color-sky-muted))]">
              <Icon aria-hidden="true" className="size-5 shrink-0" />
              {t(label)}
            </li>
          ))}
        </ul>
      </section>
      <section className="motion flex min-w-0 flex-col rounded-panel bg-surface p-6 sm:p-10 xl:p-12">
        <div className="flex items-center justify-between gap-3 lg:justify-end">
          <p className="flex items-center gap-2 font-display text-lg font-medium lg:hidden">
            <span aria-hidden="true" className="status-dot text-[hsl(var(--color-scuti))]" />
            Evo ERP
          </p>
          <Link href="/" className="text-link inline-flex min-h-10 items-center gap-2 text-sm">
            {t("К обзору")}<ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center py-8 sm:py-12">
          <LoginForm demo={isDemoMode()} />
        </div>
      </section>
    </main>
  );
}
