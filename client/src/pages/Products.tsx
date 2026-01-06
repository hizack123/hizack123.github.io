import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import { ArrowRight, Filter, Search, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import Layout from "@/components/Layout";

export default function Products() {
  const [priceRange, setPriceRange] = useState([0, 10000]);

  const products = [
    {
      id: 1,
      name: "EL7 系列交流伺服电机",
      category: "servo-motors",
      image: "/images/product-servo-motor.jpg",
      description: "高性能交流伺服系统，支持EtherCAT总线，23位高分辨率编码器。",
      specs: ["750W", "3000RPM", "2.39Nm"],
      tag: "热销"
    },
    {
      id: 2,
      name: "L8 系列伺服驱动器",
      category: "servo-drives",
      image: "/images/product-servo-drive.jpg",
      description: "新一代智能伺服驱动器，内置振动抑制算法，支持全闭环控制。",
      specs: ["220VAC", "3.5kHz", "EtherCAT"],
      tag: ""
    },
    {
      id: 3,
      name: "iSV2 一体化伺服",
      category: "integrated-motors",
      image: "/images/product-integrated-motor.jpg",
      description: "电机+驱动器+编码器一体化设计，节省安装空间，减少布线。",
      specs: ["400W", "3000RPM", "1.27Nm"],
      tag: "新品"
    },
    {
      id: 4,
      name: "EL8 高端伺服电机",
      category: "servo-motors",
      image: "/images/product-servo-motor.jpg",
      description: "专为高动态响应应用设计，低惯量，高扭矩密度。",
      specs: ["1kW", "3000RPM", "3.18Nm"],
      tag: ""
    },
    {
      id: 5,
      name: "EM3 步进电机",
      category: "stepper-systems",
      image: "/images/product-integrated-motor.jpg",
      description: "三相混合式步进电机，运行平稳，低噪音。",
      specs: ["NEMA 23", "1.2Nm", "5.6A"],
      tag: ""
    },
    {
      id: 6,
      name: "CL 闭环步进驱动器",
      category: "stepper-systems",
      image: "/images/product-servo-drive.jpg",
      description: "闭环控制技术，彻底解决丢步问题，高速性能提升30%。",
      specs: ["24-80VDC", "8.0A", "Pulse/Dir"],
      tag: "推荐"
    },
  ];

  return (
    <Layout>
      <div className="bg-secondary/30 py-8 border-b">
        <div className="container">
          <h1 className="text-3xl font-bold text-primary mb-2">产品中心</h1>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>首页</span>
            <span>/</span>
            <span className="text-primary font-medium">产品中心</span>
          </div>
        </div>
      </div>

      <div className="container py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 flex-shrink-0 space-y-8">
            <div className="flex items-center justify-between lg:hidden mb-4">
              <Button variant="outline" className="w-full flex gap-2">
                <Filter className="h-4 w-4" /> 筛选产品
              </Button>
            </div>

            <div className="hidden lg:block space-y-6">
              <div>
                <h3 className="font-bold text-primary mb-4 flex items-center gap-2">
                  <SlidersHorizontal className="h-4 w-4" /> 产品分类
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="cat-servo-motors" />
                    <Label htmlFor="cat-servo-motors" className="text-sm font-normal cursor-pointer">交流伺服电机</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="cat-servo-drives" />
                    <Label htmlFor="cat-servo-drives" className="text-sm font-normal cursor-pointer">伺服驱动器</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="cat-stepper" />
                    <Label htmlFor="cat-stepper" className="text-sm font-normal cursor-pointer">步进系统</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="cat-integrated" />
                    <Label htmlFor="cat-integrated" className="text-sm font-normal cursor-pointer">一体化电机</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="cat-controller" />
                    <Label htmlFor="cat-controller" className="text-sm font-normal cursor-pointer">运动控制器</Label>
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="font-bold text-primary mb-4">功率范围</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="power-low" />
                    <Label htmlFor="power-low" className="text-sm font-normal cursor-pointer">100W 以下</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="power-mid" />
                    <Label htmlFor="power-mid" className="text-sm font-normal cursor-pointer">100W - 750W</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="power-high" />
                    <Label htmlFor="power-high" className="text-sm font-normal cursor-pointer">750W - 3kW</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="power-ultra" />
                    <Label htmlFor="power-ultra" className="text-sm font-normal cursor-pointer">3kW 以上</Label>
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="font-bold text-primary mb-4">通讯协议</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="comm-ethercat" />
                    <Label htmlFor="comm-ethercat" className="text-sm font-normal cursor-pointer">EtherCAT</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="comm-canopen" />
                    <Label htmlFor="comm-canopen" className="text-sm font-normal cursor-pointer">CANopen</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="comm-modbus" />
                    <Label htmlFor="comm-modbus" className="text-sm font-normal cursor-pointer">Modbus RTU/TCP</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="comm-pulse" />
                    <Label htmlFor="comm-pulse" className="text-sm font-normal cursor-pointer">脉冲/方向</Label>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
              <div className="relative w-full sm:w-72">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="搜索型号、参数..." className="pl-9" />
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground whitespace-nowrap">
                <span>共 {products.length} 个产品</span>
                <select className="bg-transparent border-none font-medium text-primary focus:ring-0 cursor-pointer">
                  <option>默认排序</option>
                  <option>最新发布</option>
                  <option>功率从低到高</option>
                </select>
              </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {products.map((product) => (
                <Card key={product.id} className="group overflow-hidden border border-border/50 hover:border-primary/50 hover:shadow-lg transition-all duration-300">
                  <div className="aspect-[4/3] bg-secondary/10 relative overflow-hidden flex items-center justify-center p-6">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                    />
                    {product.tag && (
                      <div className={`absolute top-3 right-3 text-xs font-bold px-2 py-1 rounded-sm ${
                        product.tag === '热销' ? 'bg-accent text-white' : 
                        product.tag === '新品' ? 'bg-primary text-white' : 
                        'bg-secondary text-primary'
                      }`}>
                        {product.tag}
                      </div>
                    )}
                  </div>
                  <CardContent className="p-5">
                    <div className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">
                      {product.category.replace('-', ' ')}
                    </div>
                    <h3 className="text-lg font-bold text-primary mb-2 group-hover:text-accent transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2 h-10">
                      {product.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {product.specs.map((spec, i) => (
                        <span key={i} className="text-xs bg-secondary px-2 py-1 rounded text-primary/80 font-medium">
                          {spec}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1 bg-primary text-white hover:bg-primary/90">
                        选型
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1 border-primary/20 text-primary hover:bg-primary/5">
                        详情
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-12 flex justify-center gap-2">
              <Button variant="outline" size="icon" disabled>
                &lt;
              </Button>
              <Button variant="default" size="icon" className="bg-primary text-white">
                1
              </Button>
              <Button variant="outline" size="icon">
                2
              </Button>
              <Button variant="outline" size="icon">
                3
              </Button>
              <Button variant="outline" size="icon">
                &gt;
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
