import Link from "next/link";
import { useI18n } from "@/i18n/use-i18n";
/** Keep personal preferences and administrator-only sections in one settings navigation. */
export function SettingsNavigation({ section, admin }: { section: "general" | "users" | "audit"; admin: boolean }) {
  const { t } = useI18n();
  const items = [{ key: "general", href: "/settings", label: "Preferences" }, ...(admin ? [{ key: "users", href: "/settings/users", label: "Members" }, { key: "audit", href: "/settings/audit", label: "Audit log" }] : [])];
  return <nav aria-label={t("Settings sections")} className="module-nav motion-fade">{items.map((item) => <Link key={item.key} href={item.href} aria-current={section === item.key ? "page" : undefined}>{t(item.label)}</Link>)}</nav>;
}
