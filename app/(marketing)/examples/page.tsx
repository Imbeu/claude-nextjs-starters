"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import {
  Users, DollarSign, ShoppingCart, Activity,
  Bell, Star, Heart, Zap, Loader2, Search,
  AlertCircle, Info, CheckCircle2, TriangleAlert,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Toggle } from "@/components/ui/toggle"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Switch } from "@/components/ui/switch"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import {
  Form, FormControl, FormField, FormItem, FormLabel, FormMessage,
} from "@/components/ui/form"
import {
  Dialog, DialogContent, DialogDescription, DialogFooter,
  DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog"
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel,
  AlertDialogContent, AlertDialogDescription, AlertDialogFooter,
  AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {
  Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger,
} from "@/components/ui/sheet"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import {
  Command, CommandDialog, CommandEmpty, CommandGroup,
  CommandInput, CommandItem, CommandList,
} from "@/components/ui/command"
import { Separator } from "@/components/ui/separator"

import { cn } from "@/lib/utils"
import { UserAvatar } from "@/components/common/user-avatar"
import { SearchInput } from "@/components/common/search-input"
import { StatCard } from "@/components/dashboard/stat-card"
import { ThemeToggle } from "@/components/layout/theme-toggle"

import { useToast } from "@/hooks/use-toast"
import { useIsMobile } from "@/hooks/use-mobile"

import { formatDate, formatDateTime, formatRelativeTime } from "@/lib/utils/date"
import { formatCurrency, formatNumber, formatCompact, truncate, slugify } from "@/lib/utils/format"

// ─── 예제 폼 스키마 ───────────────────────────────────────────────────────────
const exampleFormSchema = z.object({
  name: z.string().min(2, "이름은 2자 이상이어야 합니다"),
  email: z.string().email("올바른 이메일 주소를 입력하세요"),
  message: z.string().min(10, "메시지는 10자 이상이어야 합니다"),
})
type ExampleFormValues = z.infer<typeof exampleFormSchema>

// ─── 샘플 데이터 ──────────────────────────────────────────────────────────────
const sampleUsers = [
  { name: "김민준", email: "minjun@example.com", role: "admin" as const, status: "활성" },
  { name: "이서연", email: "seoyeon@example.com", role: "user" as const, status: "활성" },
  { name: "박지호", email: "jiho@example.com", role: "user" as const, status: "비활성" },
  { name: "최수아", email: "sua@example.com", role: "guest" as const, status: "활성" },
  { name: "정도현", email: "dohyeon@example.com", role: "user" as const, status: "대기" },
]

const stats = [
  { title: "총 수익", value: "₩45,231,890", change: 20.1, icon: DollarSign },
  { title: "활성 사용자", value: "2,350명", change: 12.5, icon: Users },
  { title: "주문", value: "1,234건", change: -2.4, icon: ShoppingCart },
  { title: "활성 세션", value: "573개", change: 8.1, icon: Activity },
]

const sampleDates = [
  new Date(),
  new Date(Date.now() - 5 * 60 * 1000),
  new Date(Date.now() - 24 * 60 * 60 * 1000),
  new Date(2025, 0, 15),
]

const commandItems = [
  { label: "대시보드", icon: Activity },
  { label: "사용자 관리", icon: Users },
  { label: "설정", icon: Star },
  { label: "알림", icon: Bell },
]

// ─── 섹션 래퍼 ────────────────────────────────────────────────────────────────
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
        {title}
      </h3>
      {children}
    </div>
  )
}

// ─── 탭 1: UI 기본 ────────────────────────────────────────────────────────────
function TabUI() {
  const [toggled, setToggled] = useState(false)

  return (
    <div className="space-y-8">
      <Section title="Button — Variants">
        <div className="flex flex-wrap gap-2">
          <Button>기본</Button>
          <Button variant="secondary">보조</Button>
          <Button variant="destructive">위험</Button>
          <Button variant="outline">외곽선</Button>
          <Button variant="ghost">고스트</Button>
          <Button variant="link">링크</Button>
        </div>
        <div className="flex flex-wrap gap-2 items-center">
          <Button size="lg">Large</Button>
          <Button size="default">Default</Button>
          <Button size="sm">Small</Button>
          <Button size="icon" variant="outline"><Star className="size-4" /></Button>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button disabled>비활성</Button>
          <Button>
            <Loader2 className="mr-2 size-4 animate-spin" />
            로딩 중
          </Button>
        </div>
      </Section>

      <Separator />

      <Section title="Badge — Variants">
        <div className="flex flex-wrap gap-2">
          <Badge>기본</Badge>
          <Badge variant="secondary">보조</Badge>
          <Badge variant="outline">외곽선</Badge>
          <Badge variant="destructive">위험</Badge>
        </div>
      </Section>

      <Separator />

      <Section title="Alert">
        <Alert>
          <CheckCircle2 className="size-4" />
          <AlertTitle>정보 알림</AlertTitle>
          <AlertDescription>
            작업이 성공적으로 완료되었습니다. 결과를 확인하세요.
          </AlertDescription>
        </Alert>
        <Alert variant="destructive">
          <AlertCircle className="size-4" />
          <AlertTitle>오류 발생</AlertTitle>
          <AlertDescription>
            요청을 처리하는 중 오류가 발생했습니다. 다시 시도해 주세요.
          </AlertDescription>
        </Alert>
      </Section>

      <Separator />

      <Section title="Avatar (UserAvatar)">
        <div className="flex flex-wrap gap-4 items-end">
          <UserAvatar name="김민준" email="minjun@example.com" size="sm" />
          <UserAvatar name="이서연" email="seoyeon@example.com" size="md" />
          <UserAvatar name="박지호" email="jiho@example.com" size="lg" />
          <UserAvatar name="최수아" email="sua@example.com" size="md" showInfo />
        </div>
      </Section>

      <Separator />

      <Section title="Toggle">
        <div className="flex items-center gap-3">
          <Toggle
            pressed={toggled}
            onPressedChange={setToggled}
            aria-label="즐겨찾기 토글"
          >
            <Heart className={cn("size-4", toggled && "fill-red-500 text-red-500")} />
            즐겨찾기
          </Toggle>
          <span className="text-sm text-muted-foreground">
            상태: {toggled ? "활성" : "비활성"}
          </span>
        </div>
      </Section>
    </div>
  )
}

// ─── 탭 2: 폼 컴포넌트 ────────────────────────────────────────────────────────
function TabForms() {
  const [switchOn, setSwitchOn] = useState(false)
  const [sliderValue, setSliderValue] = useState([40])
  const [checkedItems, setCheckedItems] = useState<string[]>(["react"])
  const [isLoading, setIsLoading] = useState(false)
  const toast = useToast()

  const form = useForm<ExampleFormValues>({
    resolver: zodResolver(exampleFormSchema),
    defaultValues: { name: "", email: "", message: "" },
  })

  async function onSubmit(data: ExampleFormValues) {
    setIsLoading(true)
    await new Promise((r) => setTimeout(r, 1000))
    setIsLoading(false)
    toast.success("폼 제출 완료!", `${data.name}님의 메시지를 받았습니다.`)
    form.reset()
  }

  const checkboxOptions = [
    { id: "react", label: "React" },
    { id: "next", label: "Next.js" },
    { id: "ts", label: "TypeScript" },
  ]

  const toggleCheck = (id: string) => {
    setCheckedItems((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    )
  }

  return (
    <div className="space-y-8">
      <Section title="Input / Textarea / Label">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="ex-input">일반 텍스트 입력</Label>
            <Input id="ex-input" placeholder="텍스트를 입력하세요" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="ex-email">이메일 입력</Label>
            <Input id="ex-email" type="email" placeholder="you@example.com" />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="ex-textarea">Textarea</Label>
            <Textarea id="ex-textarea" placeholder="여러 줄의 텍스트를 입력하세요..." rows={3} />
          </div>
        </div>
      </Section>

      <Separator />

      <Section title="Checkbox">
        <div className="flex flex-wrap gap-6">
          {checkboxOptions.map((opt) => (
            <div key={opt.id} className="flex items-center gap-2">
              <Checkbox
                id={opt.id}
                checked={checkedItems.includes(opt.id)}
                onCheckedChange={() => toggleCheck(opt.id)}
              />
              <Label htmlFor={opt.id}>{opt.label}</Label>
            </div>
          ))}
        </div>
        <p className="text-xs text-muted-foreground">
          선택됨: {checkedItems.join(", ") || "없음"}
        </p>
      </Section>

      <Separator />

      <Section title="Switch">
        <div className="flex items-center gap-3">
          <Switch id="ex-switch" checked={switchOn} onCheckedChange={setSwitchOn} />
          <Label htmlFor="ex-switch">{switchOn ? "켜짐" : "꺼짐"}</Label>
        </div>
      </Section>

      <Separator />

      <Section title="RadioGroup">
        <RadioGroup defaultValue="option1">
          <div className="flex items-center gap-2">
            <RadioGroupItem value="option1" id="r1" />
            <Label htmlFor="r1">기본 요금제</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="option2" id="r2" />
            <Label htmlFor="r2">프로 요금제</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="option3" id="r3" />
            <Label htmlFor="r3">엔터프라이즈</Label>
          </div>
        </RadioGroup>
      </Section>

      <Separator />

      <Section title="Select">
        <Select>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="역할 선택" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="admin">관리자</SelectItem>
            <SelectItem value="user">사용자</SelectItem>
            <SelectItem value="guest">게스트</SelectItem>
          </SelectContent>
        </Select>
      </Section>

      <Separator />

      <Section title="Slider">
        <div className="space-y-3 max-w-sm">
          <Slider
            min={0}
            max={100}
            step={1}
            value={sliderValue}
            onValueChange={setSliderValue}
          />
          <p className="text-sm text-muted-foreground">현재 값: {sliderValue[0]}</p>
        </div>
      </Section>

      <Separator />

      <Section title="실제 폼 (react-hook-form + zod)">
        <Card className="max-w-md">
          <CardContent className="pt-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>이름</FormLabel>
                      <FormControl>
                        <Input placeholder="홍길동" disabled={isLoading} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>이메일</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="you@example.com" disabled={isLoading} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>메시지</FormLabel>
                      <FormControl>
                        <Textarea placeholder="10자 이상 입력하세요..." disabled={isLoading} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading && <Loader2 className="mr-2 size-4 animate-spin" />}
                  제출
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </Section>
    </div>
  )
}

// ─── 탭 3: 피드백 & 모달 ──────────────────────────────────────────────────────
function TabFeedback() {
  const toast = useToast()

  return (
    <div className="space-y-8">
      <Section title="Toast (sonner)">
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => toast.success("성공!", "작업이 완료되었습니다.")}>
            <CheckCircle2 className="mr-2 size-4" />
            Success
          </Button>
          <Button
            variant="destructive"
            onClick={() => toast.error("오류 발생", "다시 시도해 주세요.")}
          >
            <AlertCircle className="mr-2 size-4" />
            Error
          </Button>
          <Button
            variant="outline"
            onClick={() => toast.warning("주의", "이 작업은 되돌릴 수 없습니다.")}
          >
            <TriangleAlert className="mr-2 size-4" />
            Warning
          </Button>
          <Button
            variant="secondary"
            onClick={() => toast.info("안내", "새로운 업데이트가 있습니다.")}
          >
            <Info className="mr-2 size-4" />
            Info
          </Button>
        </div>
      </Section>

      <Separator />

      <Section title="Dialog">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Dialog 열기</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>설정 변경</DialogTitle>
              <DialogDescription>
                계정 설정을 변경합니다. 변경 사항은 즉시 적용됩니다.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-3 py-2">
              <div className="space-y-1">
                <Label>표시 이름</Label>
                <Input placeholder="홍길동" />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline">취소</Button>
              <Button>저장</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </Section>

      <Separator />

      <Section title="AlertDialog (확인 다이얼로그)">
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive">계정 삭제</Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>정말 삭제하시겠습니까?</AlertDialogTitle>
              <AlertDialogDescription>
                이 작업은 되돌릴 수 없습니다. 계정과 모든 데이터가 영구 삭제됩니다.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>취소</AlertDialogCancel>
              <AlertDialogAction>삭제</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </Section>

      <Separator />

      <Section title="Sheet (슬라이드 패널)">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline">Sheet 열기</Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>알림 설정</SheetTitle>
              <SheetDescription>알림 수신 방법을 설정하세요.</SheetDescription>
            </SheetHeader>
            <div className="mt-6 space-y-4">
              {["이메일 알림", "푸시 알림", "SMS 알림"].map((label) => (
                <div key={label} className="flex items-center justify-between">
                  <Label>{label}</Label>
                  <Switch />
                </div>
              ))}
            </div>
          </SheetContent>
        </Sheet>
      </Section>

      <Separator />

      <Section title="Popover">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">
              <Bell className="mr-2 size-4" />
              알림 (3)
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-72">
            <div className="space-y-2">
              <p className="text-sm font-semibold">최근 알림</p>
              {["새 메시지가 도착했습니다", "결제가 완료되었습니다", "업데이트가 있습니다"].map(
                (msg, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm py-1 border-b last:border-0">
                    <div className="mt-1 size-2 rounded-full bg-primary shrink-0" />
                    <span className="text-muted-foreground">{msg}</span>
                  </div>
                )
              )}
            </div>
          </PopoverContent>
        </Popover>
      </Section>
    </div>
  )
}

// ─── 탭 4: 데이터 표시 ────────────────────────────────────────────────────────
function TabData() {
  const [progress, setProgress] = useState(45)

  const roleVariant: Record<string, "default" | "secondary" | "outline"> = {
    admin: "default",
    user: "secondary",
    guest: "outline",
  }

  const statusVariant: Record<string, "default" | "secondary" | "outline" | "destructive"> = {
    활성: "secondary",
    비활성: "destructive",
    대기: "outline",
  }

  return (
    <div className="space-y-8">
      <Section title="StatCard">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <StatCard key={stat.title} {...stat} />
          ))}
        </div>
      </Section>

      <Separator />

      <Section title="Table">
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>사용자</TableHead>
                <TableHead>역할</TableHead>
                <TableHead>상태</TableHead>
                <TableHead className="text-right">이메일</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sampleUsers.map((user) => (
                <TableRow key={user.email}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Avatar className="size-7">
                        <AvatarFallback className="text-xs">{user.name[0]}</AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{user.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={roleVariant[user.role]}>{user.role}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={statusVariant[user.status]}>{user.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right text-muted-foreground text-xs">
                    {user.email}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </Section>

      <Separator />

      <Section title="Progress">
        <div className="space-y-3 max-w-sm">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium">스토리지 사용량</span>
            <span className="text-muted-foreground">{progress}%</span>
          </div>
          <Progress value={progress} />
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => setProgress((p) => Math.max(0, p - 10))}
            >
              -10
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setProgress((p) => Math.min(100, p + 10))}
            >
              +10
            </Button>
          </div>
        </div>
      </Section>

      <Separator />

      <Section title="Skeleton (로딩 상태)">
        <div className="grid gap-4 sm:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Card key={i}>
              <CardContent className="pt-4 space-y-3">
                <div className="flex items-center gap-2">
                  <Skeleton className="size-9 rounded-full" />
                  <div className="flex-1 space-y-1.5">
                    <Skeleton className="h-3 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </div>
                <Skeleton className="h-20 w-full" />
                <div className="flex gap-2">
                  <Skeleton className="h-8 flex-1" />
                  <Skeleton className="h-8 flex-1" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>
    </div>
  )
}

// ─── 탭 5: 유틸리티 ──────────────────────────────────────────────────────────
function TabUtils() {
  const [searchResult, setSearchResult] = useState("")

  const dateRows = [
    { fn: "formatDate", value: formatDate(sampleDates[0]) },
    { fn: "formatDateTime", value: formatDateTime(sampleDates[0]) },
    { fn: "formatRelativeTime (방금)", value: formatRelativeTime(sampleDates[1]) },
    { fn: "formatRelativeTime (어제)", value: formatRelativeTime(sampleDates[2]) },
    { fn: "formatRelativeTime (과거)", value: formatRelativeTime(sampleDates[3]) },
  ]

  const formatRows = [
    { fn: "formatCurrency(45231890)", value: formatCurrency(45231890) },
    { fn: "formatNumber(1234567)", value: formatNumber(1234567) },
    { fn: "formatCompact(1500000)", value: formatCompact(1500000) },
    { fn: "formatCompact(2500)", value: formatCompact(2500) },
    { fn: "truncate('긴 문자열...', 10)", value: truncate("이것은 매우 긴 문자열입니다", 10) },
    { fn: "slugify('Hello World')", value: slugify("Hello World") },
  ]

  return (
    <div className="space-y-8">
      <Section title="날짜 포맷 (date-fns)">
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>함수</TableHead>
                <TableHead>결과</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {dateRows.map((row) => (
                <TableRow key={row.fn}>
                  <TableCell className="font-mono text-xs text-muted-foreground">{row.fn}</TableCell>
                  <TableCell className="font-medium">{row.value}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </Section>

      <Separator />

      <Section title="숫자 포맷">
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>함수</TableHead>
                <TableHead>결과</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {formatRows.map((row) => (
                <TableRow key={row.fn}>
                  <TableCell className="font-mono text-xs text-muted-foreground">{row.fn}</TableCell>
                  <TableCell className="font-medium">{row.value}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </Section>

      <Separator />

      <Section title="SearchInput (디바운스 300ms)">
        <div className="space-y-3 max-w-sm">
          <SearchInput
            placeholder="검색어를 입력하세요..."
            onSearch={(val) => setSearchResult(val)}
          />
          {searchResult && (
            <p className="text-sm text-muted-foreground">
              디바운스 후 검색값: <span className="font-medium text-foreground">"{searchResult}"</span>
            </p>
          )}
        </div>
      </Section>
    </div>
  )
}

// ─── 탭 6: 오버레이 & 기타 ───────────────────────────────────────────────────
function TabOverlay() {
  const [cmdOpen, setCmdOpen] = useState(false)

  return (
    <div className="space-y-8">
      <Section title="Accordion">
        <Accordion type="single" collapsible className="max-w-md">
          <AccordionItem value="item-1">
            <AccordionTrigger>스타터킷이란 무엇인가요?</AccordionTrigger>
            <AccordionContent>
              Next.js App Router 기반으로 프로덕션 레디한 구조를 빠르게 시작할 수 있는 템플릿입니다.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>어떤 라이브러리가 포함되어 있나요?</AccordionTrigger>
            <AccordionContent>
              shadcn/ui, react-hook-form, zod, sonner, next-themes, date-fns, usehooks-ts 등이 포함되어 있습니다.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>다크모드를 지원하나요?</AccordionTrigger>
            <AccordionContent>
              네. next-themes를 통해 시스템 설정 기반 자동 다크모드와 수동 전환 모두 지원합니다.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </Section>

      <Separator />

      <Section title="Tooltip">
        <div className="flex gap-4">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline" size="icon">
                <Star className="size-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>즐겨찾기에 추가</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline" size="icon">
                <Bell className="size-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>알림 설정</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline" size="icon">
                <Zap className="size-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>빠른 실행</TooltipContent>
          </Tooltip>
        </div>
      </Section>

      <Separator />

      <Section title="HoverCard">
        <HoverCard>
          <HoverCardTrigger asChild>
            <Button variant="link" className="px-0">@nextjs_starter</Button>
          </HoverCardTrigger>
          <HoverCardContent className="w-64">
            <div className="flex gap-3">
              <Avatar>
                <AvatarFallback className="bg-primary text-primary-foreground">NS</AvatarFallback>
              </Avatar>
              <div className="space-y-1">
                <p className="font-semibold text-sm">NextStarter</p>
                <p className="text-xs text-muted-foreground">
                  Next.js 16 프로덕션 레디 스타터킷. App Router + shadcn/ui + TypeScript.
                </p>
                <p className="text-xs text-muted-foreground">
                  2026년 4월부터 시작
                </p>
              </div>
            </div>
          </HoverCardContent>
        </HoverCard>
      </Section>

      <Separator />

      <Section title="Command (커맨드 팔레트)">
        <Button variant="outline" onClick={() => setCmdOpen(true)}>
          <Search className="mr-2 size-4" />
          커맨드 팔레트 열기
          <kbd className="ml-2 text-xs bg-muted px-1.5 py-0.5 rounded">⌘K</kbd>
        </Button>
        <CommandDialog open={cmdOpen} onOpenChange={setCmdOpen}>
          <CommandInput placeholder="명령어를 검색하세요..." />
          <CommandList>
            <CommandEmpty>결과가 없습니다.</CommandEmpty>
            <CommandGroup heading="페이지">
              {commandItems.map((item) => (
                <CommandItem key={item.label} onSelect={() => setCmdOpen(false)}>
                  <item.icon className="mr-2 size-4" />
                  {item.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </CommandDialog>
      </Section>
    </div>
  )
}

// ─── 탭 7: 훅 & 반응형 ───────────────────────────────────────────────────────
function TabHooks() {
  const isMobile = useIsMobile()
  const [val100, setVal100] = useState("")
  const [val300, setVal300] = useState("")
  const [val800, setVal800] = useState("")

  const debounceOptions = [
    { ms: 100, val: val100, setVal: setVal100 },
    { ms: 300, val: val300, setVal: setVal300 },
    { ms: 800, val: val800, setVal: setVal800 },
  ]

  return (
    <div className="space-y-8">
      <Section title="useIsMobile">
        <Card className="max-w-sm">
          <CardContent className="pt-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm">현재 뷰포트</span>
              <Badge variant={isMobile ? "destructive" : "secondary"}>
                {isMobile ? "모바일" : "데스크탑"}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">
              768px 기준. 브라우저 창 크기를 조절해 보세요.
            </p>
          </CardContent>
        </Card>
      </Section>

      <Separator />

      <Section title="ThemeToggle">
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <span className="text-sm text-muted-foreground">
            클릭하면 다크/라이트 모드를 전환합니다
          </span>
        </div>
      </Section>

      <Separator />

      <Section title="SearchInput (디바운스 ms 조절)">
        <div className="space-y-4">
          {debounceOptions.map(({ ms, val, setVal }) => (
            <div key={ms} className="space-y-1">
              <Label className="text-xs text-muted-foreground">디바운스 {ms}ms</Label>
              <SearchInput
                placeholder={`${ms}ms 디바운스...`}
                debounceMs={ms}
                onSearch={setVal}
                className="max-w-xs"
              />
              {val && (
                <p className="text-xs text-muted-foreground">검색값: &ldquo;{val}&rdquo;</p>
              )}
            </div>
          ))}
        </div>
      </Section>
    </div>
  )
}

// ─── 메인 페이지 ──────────────────────────────────────────────────────────────
export default function ExamplesPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="mb-10 space-y-2">
        <Badge variant="secondary">예제</Badge>
        <h1 className="text-3xl font-bold tracking-tight">컴포넌트 & 기능 쇼케이스</h1>
        <p className="text-muted-foreground max-w-xl">
          스타터킷에 포함된 모든 UI 컴포넌트, 폼, 유틸리티, 훅을 실제로 동작하는 형태로 테스트하세요.
        </p>
      </div>

      <Tabs defaultValue="ui">
        <TabsList className="mb-6 flex h-auto flex-wrap gap-1">
          <TabsTrigger value="ui">UI 기본</TabsTrigger>
          <TabsTrigger value="forms">폼 컴포넌트</TabsTrigger>
          <TabsTrigger value="feedback">피드백 & 모달</TabsTrigger>
          <TabsTrigger value="data">데이터 표시</TabsTrigger>
          <TabsTrigger value="utils">유틸리티</TabsTrigger>
          <TabsTrigger value="overlay">오버레이 & 기타</TabsTrigger>
          <TabsTrigger value="hooks">훅 & 반응형</TabsTrigger>
        </TabsList>

        <TabsContent value="ui"><TabUI /></TabsContent>
        <TabsContent value="forms"><TabForms /></TabsContent>
        <TabsContent value="feedback"><TabFeedback /></TabsContent>
        <TabsContent value="data"><TabData /></TabsContent>
        <TabsContent value="utils"><TabUtils /></TabsContent>
        <TabsContent value="overlay"><TabOverlay /></TabsContent>
        <TabsContent value="hooks"><TabHooks /></TabsContent>
      </Tabs>
    </div>
  )
}
