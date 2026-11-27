
import { useI18n } from "@/i18n/use-i18n";
import Link from "next/link";

/** Keep normalized contacts and the existing deals screen reachable within CRM. */
export function CrmNavigation({ active }: { active: "contacts" | "deals" | "pipeline" }) {
  const { t } = useI18n();

  return <nav aria-label={t("Разделы CRM")} className="module-nav motion-fade">
    {([{ href: "/crm/contacts", key: "contacts", label: t("Контакты") }, { href: "/crm/pipeline", key: "pipeline", label: t("Воронка") }, { href: "/crm", key: "deals", label: t("Сделки") }] as const).map((item) => <Link key={item.key} href={item.href} aria-current={active === item.key ? "page" : undefined}>{t(item.label)}</Link>)}
  </nav>;
}
