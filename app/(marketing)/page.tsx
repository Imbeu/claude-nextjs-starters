import type { Metadata } from "next"
import Link from "next/link"
import {
  Zap, Shield, Palette, Moon, Layers, Wrench,
  ArrowRight, GitFork, LayoutDashboard, FormInput, Bell
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

export const metadata: Metadata = {
  title: "홈",
  description: "Next.js 16 + React 19 + TypeScript + Tailwind CSS v4 + shadcn/ui 기반 프로덕션 레디 스타터킷",
}

const features = [
  {
    icon: Zap,
    title: "App Router Ready",
    description: "Next.js 16 App Router + React Server Components + Turbopack 기본 탑재. 최신 아키텍처로 시작하세요.",
  },
  {
    icon: Shield,
    title: "TypeScript Strict Mode",
    description: "strict 모드 + @ 경로 별칭 설정 완료. 타입 안전한 코드를 처음부터 작성하세요.",
  },
  {
    icon: Palette,
    title: "Tailwind CSS v4",
    description: "CSS 변수 기반 디자인 토큰과 oklch 색상 시스템. tailwind.config.js 없는 최신 방식.",
  },
  {
    icon: Moon,
    title: "다크모드 지원",
    description: "next-themes 기반 FOUC 없는 다크모드. 시스템 설정 자동 감지 및 localStorage 저장.",
  },
  {
    icon: Layers,
    title: "shadcn/ui 컴포넌트",
    description: "Radix Nova 스타일 40+ 컴포넌트 준비. Atomic Design 계층 구조로 체계적으로 관리.",
  },
  {
    icon: FormInput,
    title: "폼 시스템",
    description: "react-hook-form + zod + shadcn Form 통합. 타입 안전한 폼 검증을 바로 사용하세요.",
  },
  {
    icon: LayoutDashboard,
    title: "대시보드 레이아웃",
    description: "shadcn Sidebar 기반 대시보드 레이아웃. 접이식 사이드바와 반응형 모바일 지원.",
  },
  {
    icon: Bell,
    title: "토스트 알림",
    description: "sonner 기반 리치 토스트 알림 시스템. 다크모드 자동 연동 및 Server Action 지원.",
  },
  {
    icon: Wrench,
    title: "검증된 유틸리티",
    description: "date-fns · usehooks-ts · clsx · tailwind-merge. 바퀴를 재발명하지 않고 바로 활용하세요.",
  },
]

const techStack = [
  { name: "Next.js", version: "16", description: "풀스택 리액트 프레임워크" },
  { name: "React", version: "19", description: "UI 라이브러리" },
  { name: "TypeScript", version: "5", description: "타입 안전성" },
  { name: "Tailwind CSS", version: "v4", description: "유틸리티 CSS" },
  { name: "shadcn/ui", version: "4.5", description: "UI 컴포넌트" },
  { name: "Radix UI", version: "1.4", description: "헤드리스 UI" },
  { name: "next-themes", version: "latest", description: "다크모드" },
  { name: "react-hook-form", version: "latest", description: "폼 관리" },
  { name: "zod", version: "v4", description: "스키마 검증" },
  { name: "date-fns", version: "latest", description: "날짜 유틸리티" },
  { name: "usehooks-ts", version: "latest", description: "TypeScript 훅" },
  { name: "sonner", version: "latest", description: "토스트 알림" },
]

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:py-40">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="secondary" className="mb-6">
              <Zap className="mr-1 size-3" />
              Next.js 16 · React 19 · Turbopack
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              모던 웹 개발을
              <br />
              <span className="text-primary">더 빠르게 시작하세요</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground sm:text-xl">
              프로덕션 레디 스타터킷. 레이아웃, 인증, 대시보드, 컴포넌트 시스템까지
              <br className="hidden sm:block" />
              모두 준비된 상태로 개발을 시작하세요.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="gap-2">
                <Link href="/dashboard">
                  대시보드 보기
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="gap-2">
                <Link href="https://github.com" target="_blank">
                  <GitFork className="size-4" />
                  GitHub
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Separator />

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="secondary" className="mb-4">기능</Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            모든 것이 준비되어 있습니다
          </h2>
          <p className="mt-4 text-muted-foreground">
            처음 설정에 시간 낭비 없이 바로 비즈니스 로직 개발에 집중하세요.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="transition-shadow hover:shadow-md">
              <CardHeader className="pb-3">
                <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10">
                  <feature.icon className="size-5 text-primary" />
                </div>
                <CardTitle className="text-base">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Separator />

      {/* Tech Stack */}
      <section id="tech-stack" className="bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="secondary" className="mb-4">기술 스택</Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              검증된 기술로 구성
            </h2>
            <p className="mt-4 text-muted-foreground">
              업계 표준 라이브러리만 사용합니다. 바퀴를 재발명하지 않습니다.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {techStack.map((tech) => (
              <Card key={tech.name} className="text-center">
                <CardHeader className="pb-2 pt-4">
                  <CardTitle className="text-sm font-semibold">{tech.name}</CardTitle>
                  <Badge variant="outline" className="mx-auto text-xs">
                    {tech.version}
                  </Badge>
                </CardHeader>
                <CardContent className="pb-4">
                  <CardDescription className="text-xs">{tech.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="rounded-2xl bg-primary p-8 text-center text-primary-foreground sm:p-12">
          <h2 className="text-2xl font-bold sm:text-3xl">지금 바로 시작하세요</h2>
          <p className="mt-3 text-primary-foreground/80">
            클론하고, 설치하고, 개발을 시작하세요. 설정은 이미 완료되어 있습니다.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" variant="secondary" className="gap-2">
              <Link href="/dashboard">
                <LayoutDashboard className="size-4" />
                대시보드 둘러보기
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="gap-2 border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
            >
              <Link href="https://github.com" target="_blank">
                <GitFork className="size-4" />
                GitHub에서 보기
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
