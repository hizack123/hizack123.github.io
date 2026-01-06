import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, CheckCircle2, Download, Settings, Zap } from "lucide-react";
import { Link } from "wouter";
import Layout from "@/components/Layout";

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center overflow-hidden bg-primary">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero-banner.jpg" 
            alt="Industrial Automation" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-transparent" />
        </div>
        
        <div className="container relative z-10 text-white">
          <div className="max-w-2xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 border border-accent/30 text-accent text-sm font-medium mb-6 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </span>
              CES 2026 创新奖获奖产品
            </div>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6 tracking-tight">
              驱动未来的<br />
              <span className="text-accent">精密运动控制</span>
            </h1>
            <p className="text-xl text-white/80 mb-8 leading-relaxed max-w-xl">
              ServoTech 提供全系列高性能伺服电机和驱动系统，为您的工业自动化设备注入精准、高效、可靠的动力核心。
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white border-0 h-12 px-8 text-base font-semibold shadow-lg shadow-accent/20">
                探索产品系列 <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 h-12 px-8 text-base backdrop-blur-sm">
                下载选型手册 <Download className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute bottom-0 right-0 w-1/3 h-2 bg-accent" />
        <div className="absolute bottom-0 left-0 w-2/3 h-1 bg-white/20" />
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-background border-b">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "行业经验", value: "25+", suffix: "年" },
              { label: "全球客户", value: "10,000+", suffix: "家" },
              { label: "专利技术", value: "500+", suffix: "项" },
              { label: "研发人员", value: "300+", suffix: "人" },
            ].map((stat, index) => (
              <div key={index} className="text-center md:text-left border-r last:border-0 border-border/50">
                <div className="text-4xl font-bold text-primary mb-1">
                  {stat.value}<span className="text-lg text-muted-foreground ml-1 font-normal">{stat.suffix}</span>
                </div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-20 bg-secondary/30">
        <div className="container">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-primary mb-4">核心产品系列</h2>
              <p className="text-muted-foreground max-w-2xl">
                从基础步进到高端伺服，我们提供全面的运动控制解决方案，满足不同应用场景的需求。
              </p>
            </div>
            <Link href="/products" className="hidden md:flex items-center text-accent font-medium hover:underline">
              浏览所有产品 <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Product Card 1 */}
            <Card className="group overflow-hidden border-0 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="aspect-[4/3] bg-white relative overflow-hidden flex items-center justify-center p-8">
                <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/5 z-0" />
                <img 
                  src="/images/product-servo-motor.jpg" 
                  alt="AC Servo Motors" 
                  className="w-full h-full object-contain z-10 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 z-20 bg-accent text-white text-xs font-bold px-2 py-1 rounded-sm">
                  热销
                </div>
              </div>
              <CardContent className="p-6 bg-white">
                <h3 className="text-xl font-bold text-primary mb-2 group-hover:text-accent transition-colors">EL7 系列交流伺服</h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  高性能交流伺服系统，支持EtherCAT总线，23位高分辨率编码器，响应频宽高达3.5kHz。
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center text-xs text-primary/80">
                    <CheckCircle2 className="h-3 w-3 text-accent mr-2" /> 功率范围: 50W - 7.5kW
                  </li>
                  <li className="flex items-center text-xs text-primary/80">
                    <CheckCircle2 className="h-3 w-3 text-accent mr-2" /> 通讯协议: EtherCAT / Modbus
                  </li>
                </ul>
                <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all">
                  查看详情
                </Button>
              </CardContent>
            </Card>

            {/* Product Card 2 */}
            <Card className="group overflow-hidden border-0 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="aspect-[4/3] bg-white relative overflow-hidden flex items-center justify-center p-8">
                <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/5 z-0" />
                <img 
                  src="/images/product-servo-drive.jpg" 
                  alt="Servo Drives" 
                  className="w-full h-full object-contain z-10 group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-6 bg-white">
                <h3 className="text-xl font-bold text-primary mb-2 group-hover:text-accent transition-colors">L8 系列伺服驱动器</h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  新一代智能伺服驱动器，内置振动抑制算法，支持全闭环控制，体积更小，性能更强。
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center text-xs text-primary/80">
                    <CheckCircle2 className="h-3 w-3 text-accent mr-2" /> 3.5kHz 速度环带宽
                  </li>
                  <li className="flex items-center text-xs text-primary/80">
                    <CheckCircle2 className="h-3 w-3 text-accent mr-2" /> STO 安全功能
                  </li>
                </ul>
                <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all">
                  查看详情
                </Button>
              </CardContent>
            </Card>

            {/* Product Card 3 */}
            <Card className="group overflow-hidden border-0 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="aspect-[4/3] bg-white relative overflow-hidden flex items-center justify-center p-8">
                <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/5 z-0" />
                <img 
                  src="/images/product-integrated-motor.jpg" 
                  alt="Integrated Motors" 
                  className="w-full h-full object-contain z-10 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 z-20 bg-primary text-white text-xs font-bold px-2 py-1 rounded-sm">
                  新品
                </div>
              </div>
              <CardContent className="p-6 bg-white">
                <h3 className="text-xl font-bold text-primary mb-2 group-hover:text-accent transition-colors">iSV2 一体化伺服</h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  电机+驱动器+编码器一体化设计，节省安装空间，减少布线，是AGV和紧凑型设备的理想选择。
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center text-xs text-primary/80">
                    <CheckCircle2 className="h-3 w-3 text-accent mr-2" /> 节省 40% 安装空间
                  </li>
                  <li className="flex items-center text-xs text-primary/80">
                    <CheckCircle2 className="h-3 w-3 text-accent mr-2" /> IP65 防护等级
                  </li>
                </ul>
                <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all">
                  查看详情
                </Button>
              </CardContent>
            </Card>
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Button variant="ghost" className="text-accent">
              浏览所有产品 <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Feature/About Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-accent/10 rounded-tl-3xl z-0" />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/10 rounded-br-3xl z-0" />
              <img 
                src="/images/about-us.jpg" 
                alt="R&D Team" 
                className="relative z-10 rounded-lg shadow-2xl w-full"
              />
              <div className="absolute bottom-8 left-8 z-20 bg-white/90 backdrop-blur p-6 rounded-lg shadow-lg max-w-xs hidden md:block">
                <div className="flex items-center gap-4 mb-2">
                  <div className="h-10 w-10 rounded-full bg-accent flex items-center justify-center text-white">
                    <Zap className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-bold text-primary">快速响应</div>
                    <div className="text-xs text-muted-foreground">24小时技术支持</div>
                  </div>
                </div>
                <p className="text-xs text-primary/70">
                  我们的专家团队随时准备为您解决复杂的运动控制难题。
                </p>
              </div>
            </div>
            
            <div>
              <div className="inline-block px-3 py-1 rounded-full bg-secondary text-primary text-xs font-bold mb-4">
                为什么选择 ServoTech
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
                不仅仅是产品，更是<br />
                <span className="text-accent">完整的运动控制解决方案</span>
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                ServoTech 始终坚持以技术创新为驱动，以客户需求为导向。我们不仅提供高品质的电机和驱动器，更深入理解您的应用场景，为您量身定制最优的运动控制方案。
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                <div className="flex gap-4">
                  <div className="mt-1 bg-primary/5 p-2 rounded-md h-fit">
                    <Settings className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary mb-1">精准控制</h4>
                    <p className="text-sm text-muted-foreground">高达23位编码器分辨率，实现微米级定位精度。</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="mt-1 bg-primary/5 p-2 rounded-md h-fit">
                    <Zap className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary mb-1">高效节能</h4>
                    <p className="text-sm text-muted-foreground">先进的电流矢量控制算法，显著降低能耗和发热。</p>
                  </div>
                </div>
              </div>
              
              <Button className="bg-primary text-white hover:bg-primary/90">
                了解更多关于我们
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/pattern.svg')] opacity-5" />
        <div className="container relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">准备好升级您的设备性能了吗？</h2>
          <p className="text-white/70 max-w-2xl mx-auto mb-10 text-lg">
            使用我们的在线选型工具，快速找到最适合您应用的伺服电机系统，或者直接联系我们的技术专家。
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white border-0 h-14 px-8 text-lg font-semibold">
              开始在线选型
            </Button>
            <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 h-14 px-8 text-lg backdrop-blur-sm">
              联系销售代表
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
