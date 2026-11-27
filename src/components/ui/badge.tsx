import { useI18n } from "@/i18n/use-i18n";
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";

/** Render labels and tags with the shared pill shape. */
export const badgeVariants = cva("motion-fade inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm font-medium leading-tight", {
  variants: {
    variant: {
      default: "border-transparent bg-muted text-muted-foreground",
      secondary: "border-transparent bg-muted text-muted-foreground",
      destructive: "border-border bg-surface text-foreground",
      outline: "border-border bg-surface text-foreground",
    },
  },
  defaultVariants: { variant: "default" },
});

type StatusTone = "success" | "warning" | "danger" | "info" | "subtle";

export type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badgeVariants> & {
  status?: string;
  tone?: StatusTone;
};

const statusTones: Record<string, StatusTone> = {
  "Оплачен": "success",
  "Выиграна": "success",
  "Завершён": "success",
  "Завершена": "success",
  "В наличии": "success",
  "Работает": "success",
  "Проиграна": "danger",
  "Нет в наличии": "danger",
  "Неактивен": "subtle",
  "Просрочен": "danger",
  "Отменён": "subtle",
  "Приостановлен": "warning",
  "Переговоры": "warning",
  "В отпуске": "warning",
  "Мало на складе": "warning",
  "Частично оплачен": "warning",
  "На проверке": "warning",
  "Планирование": "warning",
};

const statusDotClass: Record<StatusTone, string> = {
  success: "text-[hsl(var(--color-live))]",
  warning: "text-[hsl(var(--color-dev))]",
  danger: "text-[hsl(var(--color-scuti))]",
  info: "text-[hsl(var(--color-demo))]",
  subtle: "text-[hsl(var(--color-subtle))]",
};

/** Display a status with a readable label and a semantic color dot. */
export function Badge({ status, tone, className, children, variant, ...props }: BadgeProps) {
  const { t } = useI18n();
  if (!status) return <span className={cn(badgeVariants({ variant }), className)} {...props}>{children}</span>;

  const dotClass = statusDotClass[tone ?? (Object.hasOwn(statusTones, status) ? statusTones[status] : undefined) ?? "info"];
  return (
    <span className={cn(badgeVariants({ variant: "outline" }), className)} {...props}>
      <span aria-hidden="true" className={cn("status-dot", dotClass)} />
      {t(status)}
    </span>
  );
}
