import Link from "next/link"
import { Zap } from "lucide-react"
import { Separator } from "@/components/ui/separator"

const footerLinks = {
  제품: [
    { label: "기능", href: "#features" },
    { label: "컴포넌트", href: "#components" },
    { label: "기술 스택", href: "#tech-stack" },
  ],
  리소스: [
    { label: "문서", href: "#" },
    { label: "GitHub", href: "https://github.com" },
    { label: "대시보드 예시", href: "/dashboard" },
  ],
  인증: [
    { label: "로그인", href: "/login" },
    { label: "회원가입", href: "/signup" },
  ],
}

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {/* 브랜드 */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <div className="flex size-7 items-center justify-center rounded-md bg-primary">
                <Zap className="size-4 text-primary-foreground" />
              </div>
              <span>NextStarter</span>
            </Link>
            <p className="mt-3 text-sm text-muted-foreground">
              Next.js 16 기반 프로덕션 레디 스타터킷. 더 빠르게 개발을 시작하세요.
            </p>
          </div>

          {/* 링크 그룹 */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="mb-3 text-sm font-semibold">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} NextStarter. MIT License.
          </p>
          <p className="text-xs text-muted-foreground">
            Built with Next.js 16 · React 19 · Tailwind CSS v4 · shadcn/ui
          </p>
        </div>
      </div>
    </footer>
  )
}
