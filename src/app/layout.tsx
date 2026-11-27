import type { Metadata } from "next";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { NextIntlClientProvider } from "next-intl";
import { getI18n } from "@/i18n/server";
import "./globals.css";
import "./fonts.css";

/** Describe the application in the same language as the server-rendered interface. */
export async function generateMetadata(): Promise<Metadata> { const { t } = await getI18n(); return { title: { default: t("Evo ERP — рабочее пространство"), template: "%s · Evo ERP" }, description: t("Модульный ERP-шаблон: CRM, финансы, склад, команда и проекты.") }; }

/** Load local interface fonts and share theme and notification providers. */
export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { locale, t } = await getI18n();
  return (
    <html lang={locale} suppressHydrationWarning>
      <body>
        <NextIntlClientProvider locale={locale} messages={null} timeZone="Europe/Moscow">
          <ThemeProvider>
            <a href="#main-content" className="sr-only z-[100] rounded-lg bg-primary text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:px-4 focus:py-3">{t("К содержимому")}</a>
            {children}
            <Toaster />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
