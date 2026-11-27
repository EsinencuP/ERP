import { formatDateOnly } from "@/lib/utils";
import { DEFAULT_LOCALE, type Locale } from "@/i18n/config";

import { Badge } from "@/components/ui/badge";
import type { LeaveStatus, LeaveType } from "../types";

export const LEAVE_TYPE_LABELS: Record<LeaveType, string> = { ANNUAL: "Ежегодный", SICK: "Больничный", UNPAID: "Без сохранения оплаты", PARENTAL: "По уходу за ребёнком", OTHER: "Другой" };
export const LEAVE_STATUS_LABELS: Record<LeaveStatus, string> = { PENDING: "На согласовании", APPROVED: "Одобрена", REJECTED: "Отклонена", CANCELLED: "Отменена (архив)" };
/** Display leave workflow states with text and shared semantic colors. */
export function LeaveStatusBadge({ status }: { status: LeaveStatus }) {
  const tone = status === "PENDING" ? "warning" : status === "APPROVED" ? "success" : status === "REJECTED" ? "danger" : "subtle";
  return <Badge status={LEAVE_STATUS_LABELS[status]} tone={tone} className="whitespace-nowrap" />;
}
/** Format a stored DATE as a calendar label without a timezone shift. */
export function leaveDateLabel(value: string, locale: Locale = DEFAULT_LOCALE): string { return formatDateOnly(value, locale); }
