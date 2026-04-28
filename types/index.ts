import type { LucideIcon } from "lucide-react"

export type NavItem = {
  label: string
  href: string
  icon?: LucideIcon
  external?: boolean
  badge?: string
}

export type FeatureItem = {
  icon: LucideIcon
  title: string
  description: string
}

export type TechStackItem = {
  name: string
  version: string
  description: string
  href?: string
}

export type User = {
  id: string
  name: string
  email: string
  image?: string
  role: "admin" | "user" | "guest"
  createdAt: Date
}

export type ApiResponse<T> = {
  data: T
  message: string
  success: boolean
}

export type PaginatedResponse<T> = ApiResponse<T[]> & {
  total: number
  page: number
  pageSize: number
  totalPages: number
}

export type SortOrder = "asc" | "desc"

export type TableColumn<T> = {
  key: keyof T
  label: string
  sortable?: boolean
  render?: (value: T[keyof T], row: T) => React.ReactNode
}
