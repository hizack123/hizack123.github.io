import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Search, Menu, X, ChevronDown } from "lucide-react";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { name: "产品中心", path: "/products" },
    { name: "解决方案", path: "/solutions" },
    { name: "技术支持", path: "/support" },
    { name: "关于我们", path: "/about" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans text-foreground">
      {/* Top Bar */}
      <div className="bg-primary text-primary-foreground py-2 text-xs hidden md:block">
        <div className="container flex justify-between items-center">
          <div className="flex gap-4">
            <span>股票代码: 002979</span>
            <span>服务热线: 400-885-5521</span>
          </div>
          <div className="flex gap-4">
            <Link href="/news" className="hover:text-accent transition-colors">新闻动态</Link>
            <Link href="/contact" className="hover:text-accent transition-colors">联系我们</Link>
            <div className="flex gap-2 items-center cursor-pointer hover:text-accent">
              <span>中文</span>
              <ChevronDown className="h-3 w-3" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
        <div className="container flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 mr-8">
            <div className="h-10 w-10 bg-primary flex items-center justify-center rounded-sm">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-6 w-6 text-white"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <span className="text-2xl font-bold tracking-tight text-primary">SERVO<span className="text-foreground font-light">TECH</span></span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 flex-1">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <span
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-primary relative py-2 group cursor-pointer",
                    location === item.path ? "text-primary" : "text-muted-foreground"
                  )}
                >
                  {item.name}
                  <span className={cn(
                    "absolute bottom-0 left-0 w-full h-0.5 bg-primary scale-x-0 transition-transform group-hover:scale-x-100",
                    location === item.path && "scale-x-100"
                  )} />
                </span>
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <input
                type="search"
                placeholder="搜索产品型号..."
                className="h-9 w-64 rounded-md border border-input bg-transparent px-9 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
              />
            </div>
            <Button variant="default" className="bg-accent hover:bg-accent/90 text-white font-semibold shadow-md">
              在线询价
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t p-4 bg-background absolute w-full shadow-lg">
            <nav className="flex flex-col gap-4">
              {navItems.map((item) => (
                <Link key={item.path} href={item.path} onClick={() => setIsMobileMenuOpen(false)}>
                  <span className="block py-2 text-lg font-medium border-b border-border/50">
                    {item.name}
                  </span>
                </Link>
              ))}
              <div className="pt-4">
                <input
                  type="search"
                  placeholder="搜索产品..."
                  className="w-full h-10 rounded-md border border-input px-3 mb-4"
                />
                <Button className="w-full bg-accent text-white">在线询价</Button>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground pt-16 pb-8">
        <div className="container grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="h-8 w-8 bg-white/10 flex items-center justify-center rounded-sm">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5 text-white"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
              <span className="text-xl font-bold">SERVO<span className="font-light">TECH</span></span>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed mb-6">
              致力于为全球工业自动化提供高精度、高可靠性的运动控制解决方案。我们是您值得信赖的合作伙伴。
            </p>
            <div className="flex gap-4">
              {/* Social Icons */}
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors cursor-pointer">
                  <div className="h-4 w-4 bg-white/80" />
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-6 relative inline-block">
              产品中心
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-accent"></span>
            </h3>
            <ul className="space-y-3 text-sm text-primary-foreground/70">
              <li><Link href="/products/servo-motors" className="hover:text-white transition-colors">交流伺服电机</Link></li>
              <li><Link href="/products/servo-drives" className="hover:text-white transition-colors">伺服驱动器</Link></li>
              <li><Link href="/products/stepper-systems" className="hover:text-white transition-colors">步进系统</Link></li>
              <li><Link href="/products/integrated-motors" className="hover:text-white transition-colors">一体化电机</Link></li>
              <li><Link href="/products/motion-controllers" className="hover:text-white transition-colors">运动控制器</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-6 relative inline-block">
              支持与服务
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-accent"></span>
            </h3>
            <ul className="space-y-3 text-sm text-primary-foreground/70">
              <li><Link href="/downloads" className="hover:text-white transition-colors">资料下载</Link></li>
              <li><Link href="/software" className="hover:text-white transition-colors">软件中心</Link></li>
              <li><Link href="/faq" className="hover:text-white transition-colors">常见问题</Link></li>
              <li><Link href="/videos" className="hover:text-white transition-colors">视频教程</Link></li>
              <li><Link href="/warranty" className="hover:text-white transition-colors">售后政策</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-6 relative inline-block">
              联系我们
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-accent"></span>
            </h3>
            <ul className="space-y-4 text-sm text-primary-foreground/70">
              <li className="flex items-start gap-3">
                <div className="mt-1 min-w-4 h-4 rounded-full border border-white/30" />
                <span>深圳市南山区科技园北区高新北四道16号</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="min-w-4 h-4 rounded-full border border-white/30" />
                <span>sales@servotech.com</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="min-w-4 h-4 rounded-full border border-white/30" />
                <span>400-885-5521</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="container border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-primary-foreground/50">
          <p>© 2026 ServoTech Automation Co., Ltd. All Rights Reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy">隐私政策</Link>
            <Link href="/terms">使用条款</Link>
            <Link href="/sitemap">网站地图</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
