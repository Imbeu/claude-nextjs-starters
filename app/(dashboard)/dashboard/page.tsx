import type { Metadata } from "next"
import { Users, DollarSign, ShoppingCart, Activity } from "lucide-react"
import { StatCard } from "@/components/dashboard/stat-card"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Skeleton } from "@/components/ui/skeleton"
import { SearchInput } from "@/components/common/search-input"

export const metadata: Metadata = {
  title: "대시보드",
}

const stats = [
  { title: "총 수익", value: "₩45,231,890", change: 20.1, icon: DollarSign },
  { title: "활성 사용자", value: "+2,350", change: 180.1, icon: Users },
  { title: "주문", value: "+12,234", change: 19, icon: ShoppingCart },
  { title: "활성 세션", value: "+573", change: -2.4, icon: Activity },
]

const recentActivity = [
  { user: "김민준", email: "minjun@example.com", action: "새 구독 시작", time: "방금 전", status: "완료" },
  { user: "이서연", email: "seoyeon@example.com", action: "결제 진행", time: "1분 전", status: "진행중" },
  { user: "박지호", email: "jiho@example.com", action: "계정 생성", time: "3분 전", status: "완료" },
  { user: "최수아", email: "sua@example.com", action: "프로필 업데이트", time: "5분 전", status: "완료" },
  { user: "정도현", email: "dohyeon@example.com", action: "API 키 발급", time: "7분 전", status: "완료" },
]

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      {/* 통계 카드 */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* 탭 콘텐츠 */}
      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">개요</TabsTrigger>
          <TabsTrigger value="activity">최근 활동</TabsTrigger>
          <TabsTrigger value="components">컴포넌트</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-4 grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>매출 현황</CardTitle>
              <CardDescription>최근 30일 간의 매출 데이터</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {["1월", "2월", "3월", "4월", "5월"].map((month, i) => (
                <div key={month} className="flex items-center gap-3">
                  <span className="w-6 text-xs text-muted-foreground">{month}</span>
                  <div className="flex-1 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-2 rounded-full bg-primary transition-all"
                      style={{ width: `${[40, 65, 50, 80, 70][i]}%` }}
                    />
                  </div>
                  <span className="w-16 text-right text-xs font-medium">
                    ₩{[4.2, 6.8, 5.1, 8.4, 7.3][i]}M
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>로딩 상태 예시</CardTitle>
              <CardDescription>Skeleton 컴포넌트 시연</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-3">
                  <Skeleton className="size-9 rounded-full" />
                  <div className="flex-1 space-y-1.5">
                    <Skeleton className="h-3 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity" className="mt-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>최근 활동</CardTitle>
                <CardDescription>사용자 활동 실시간 로그</CardDescription>
              </div>
              <SearchInput placeholder="활동 검색..." className="w-48" />
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((item) => (
                  <div key={item.email} className="flex items-center gap-3">
                    <Avatar className="size-8">
                      <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                        {item.user[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{item.user}</p>
                      <p className="text-xs text-muted-foreground truncate">{item.action}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1 shrink-0">
                      <Badge
                        variant={item.status === "완료" ? "secondary" : "outline"}
                        className="text-xs"
                      >
                        {item.status}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{item.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="components" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>컴포넌트 쇼케이스</CardTitle>
              <CardDescription>스타터킷에 포함된 Badge, Alert 등 주요 컴포넌트</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <p className="mb-2 text-sm font-medium">Badge 변형</p>
                <div className="flex flex-wrap gap-2">
                  <Badge>기본</Badge>
                  <Badge variant="secondary">보조</Badge>
                  <Badge variant="outline">외곽선</Badge>
                  <Badge variant="destructive">위험</Badge>
                </div>
              </div>
              <div>
                <p className="mb-2 text-sm font-medium">Button 변형</p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">button.tsx에서 확인</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
