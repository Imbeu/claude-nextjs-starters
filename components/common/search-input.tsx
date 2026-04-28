"use client"

import { useState, useCallback } from "react"
import { Search, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useDebounceValue } from "usehooks-ts"

interface SearchInputProps {
  placeholder?: string
  onSearch?: (value: string) => void
  debounceMs?: number
  className?: string
}

export function SearchInput({
  placeholder = "검색...",
  onSearch,
  debounceMs = 300,
  className,
}: SearchInputProps) {
  const [value, setValue] = useState("")
  const [debouncedValue] = useDebounceValue(value, debounceMs)

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setValue(e.target.value)
      if (onSearch) onSearch(debouncedValue)
    },
    [debouncedValue, onSearch]
  )

  const handleClear = useCallback(() => {
    setValue("")
    if (onSearch) onSearch("")
  }, [onSearch])

  return (
    <div className={cn("relative flex items-center", className)}>
      <Search className="absolute left-2.5 size-4 text-muted-foreground" />
      <Input
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        className="pl-9 pr-8"
      />
      {value && (
        <Button
          variant="ghost"
          size="icon-xs"
          className="absolute right-1.5 text-muted-foreground hover:text-foreground"
          onClick={handleClear}
          type="button"
        >
          <X className="size-3" />
        </Button>
      )}
    </div>
  )
}
