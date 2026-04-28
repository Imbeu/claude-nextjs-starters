import { type LucideIcon, TrendingDown, TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface StatCardProps {
  title: string
  value: string
  change?: number
  changeLabel?: string
  icon: LucideIcon
  className?: string
}

export function StatCard({
  title,
  value,
  change,
  changeLabel = "지난달 대비",
  icon: Icon,
  className,
}: StatCardProps) {
  const isPositive = change !== undefined && change >= 0

  return (
    <Card className={cn("", className)}>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <div className="flex size-8 items-center justify-center rounded-md bg-muted">
          <Icon className="size-4 text-muted-foreground" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {change !== undefined && (
          <div
            className={cn(
              "mt-1 flex items-center gap-1 text-xs",
              isPositive ? "text-green-600 dark:text-green-400" : "text-red-500 dark:text-red-400"
            )}
          >
            {isPositive ? (
              <TrendingUp className="size-3" />
            ) : (
              <TrendingDown className="size-3" />
            )}
            <span>
              {isPositive ? "+" : ""}
              {change}% {changeLabel}
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
