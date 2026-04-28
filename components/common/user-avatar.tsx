import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

interface UserAvatarProps {
  name?: string
  email?: string
  image?: string
  size?: "sm" | "md" | "lg"
  showInfo?: boolean
  className?: string
}

const sizeMap = {
  sm: "size-7",
  md: "size-9",
  lg: "size-11",
}

function getInitials(name?: string, email?: string): string {
  if (name) {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }
  if (email) return email[0].toUpperCase()
  return "U"
}

export function UserAvatar({
  name,
  email,
  image,
  size = "md",
  showInfo = false,
  className,
}: UserAvatarProps) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <Avatar className={sizeMap[size]}>
        {image && <AvatarImage src={image} alt={name ?? "사용자"} />}
        <AvatarFallback className="bg-primary text-primary-foreground text-xs font-medium">
          {getInitials(name, email)}
        </AvatarFallback>
      </Avatar>
      {showInfo && (name ?? email) && (
        <div className="grid flex-1 text-sm leading-tight">
          {name && <span className="truncate font-medium">{name}</span>}
          {email && <span className="truncate text-xs text-muted-foreground">{email}</span>}
        </div>
      )}
    </div>
  )
}
