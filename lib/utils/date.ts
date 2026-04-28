import {
  format,
  formatDistanceToNow,
  isToday,
  isYesterday,
  parseISO,
} from "date-fns"
import { ko } from "date-fns/locale"

export function formatDate(date: Date | string, pattern = "yyyy년 MM월 dd일"): string {
  const d = typeof date === "string" ? parseISO(date) : date
  return format(d, pattern, { locale: ko })
}

export function formatDateTime(date: Date | string): string {
  const d = typeof date === "string" ? parseISO(date) : date
  return format(d, "yyyy년 MM월 dd일 HH:mm", { locale: ko })
}

export function formatRelativeTime(date: Date | string): string {
  const d = typeof date === "string" ? parseISO(date) : date
  if (isToday(d)) return formatDistanceToNow(d, { addSuffix: true, locale: ko })
  if (isYesterday(d)) return "어제"
  return format(d, "MM월 dd일", { locale: ko })
}
