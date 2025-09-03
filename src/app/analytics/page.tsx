"use client"

import { MainLayout } from "@/components/layout/MainLayout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  Eye, 
  BarChart3,
  PieChart,
  Download,
  Calendar,
  Filter,
  Target,
  Activity,
  Zap
} from "lucide-react"

export default function AnalyticsDashboard() {
  const revenueData = [
    { month: "Jan", revenue: 45000, target: 40000 },
    { month: "Feb", revenue: 52000, target: 45000 },
    { month: "Mar", revenue: 48000, target: 50000 },
    { month: "Apr", revenue: 61000, target: 55000 },
    { month: "May", revenue: 58000, target: 60000 },
    { month: "Jun", revenue: 67000, target: 65000 }
  ]

  const kpis = [
    {
      title: "Total Revenue",
      value: "$331,000",
      target: "$320,000",
      achievement: "103%",
      trend: "up",
      icon: DollarSign
    },
    {
      title: "Customer Growth",
      value: "2,450",
      target: "2,500",
      achievement: "98%",
      trend: "up",
      icon: Users
    },
    {
      title: "Market Share",
      value: "12.5%",
      target: "15%",
      achievement: "83%",
      trend: "up",
      icon: Target
    },
    {
      title: "Customer Satisfaction",
      value: "4.8/5",
      target: "4.5/5",
      achievement: "107%",
      trend: "up",
      icon: Activity
    }
  ]

  const channelPerformance = [
    { channel: "Mobile Units", revenue: 125000, percentage: 38, growth: 15 },
    { channel: "Franchises", revenue: 98000, percentage: 30, growth: 12 },
    { channel: "Online", revenue: 68000, percentage: 20, growth: 25 },
    { channel: "Events", revenue: 40000, percentage: 12, growth: 8 }
  ]

  const productPerformance = [
    { product: "Classic Corn", revenue: 145000, percentage: 44, growth: 10 },
    { product: "Caramel Flavor", revenue: 89000, percentage: 27, growth: 18 },
    { product: "Chocolate", revenue: 65000, percentage: 20, growth: 22 },
    { product: "Special Edition", revenue: 32000, percentage: 9, growth: 35 }
  ]

  const customerInsights = {
    totalCustomers: 2450,
    newCustomers: 320,
    returningCustomers: 2130,
    averageOrderValue: 25.50,
    customerLifetimeValue: 450,
    retentionRate: 87
  }

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case "up":
        return "text-green-600"
      case "down":
        return "text-red-600"
      default:
        return "text-gray-600"
    }
  }

  const getAchievementColor = (achievement: string) => {
    const value = parseFloat(achievement.replace("%", ""))
    if (value >= 100) return "text-green-600"
    if (value >= 90) return "text-yellow-600"
    return "text-red-600"
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Analytics Dashboard</h1>
            <p className="text-muted-foreground">
              Comprehensive business analytics and insights
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline">
              <Calendar className="mr-2 h-4 w-4" />
              Date Range
            </Button>
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              Filters
            </Button>
            <Button>
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {kpis.map((kpi, index) => (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {kpi.title}
                </CardTitle>
                <kpi.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpi.value}</div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Target: {kpi.target}</span>
                  <span className={getAchievementColor(kpi.achievement)}>
                    {kpi.achievement}
                  </span>
                </div>
                <div className="flex items-center space-x-1 mt-1">
                  <TrendingUp className={`h-3 w-3 ${getTrendColor(kpi.trend)}`} />
                  <span className={`text-xs ${getTrendColor(kpi.trend)}`}>
                    {kpi.trend === "up" ? "↑" : "↓"}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Revenue Overview */}
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Revenue Overview</CardTitle>
              <CardDescription>
                Monthly revenue vs target performance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] bg-gray-50 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <BarChart3 className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-500">Revenue chart will be displayed here</p>
                  <p className="text-sm text-gray-400">Integration with chart library</p>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                {revenueData.map((data, index) => (
                  <div key={index} className="flex items-center justify-between text-sm">
                    <span className="font-medium">{data.month}</span>
                    <div className="flex items-center space-x-4">
                      <span>${data.revenue.toLocaleString()}</span>
                      <span className="text-muted-foreground">Target: ${data.target.toLocaleString()}</span>
                      <Badge variant={data.revenue >= data.target ? "default" : "secondary"}>
                        {data.revenue >= data.target ? "Achieved" : "Below Target"}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Revenue Distribution</CardTitle>
              <CardDescription>
                Revenue by business channel
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[200px] bg-gray-50 dark:bg-gray-800 rounded-lg flex items-center justify-center mb-4">
                <div className="text-center">
                  <PieChart className="h-12 w-12 mx-auto text-gray-400 mb-2" />
                  <p className="text-gray-500 text-sm">Pie chart</p>
                </div>
              </div>
              <div className="space-y-3">
                {channelPerformance.map((channel, index) => (
                  <div key={index} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{channel.channel}</span>
                      <span className="text-muted-foreground">${channel.revenue.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${channel.percentage}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-muted-foreground">{channel.percentage}%</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <TrendingUp className="h-3 w-3 text-green-600" />
                      <span className="text-xs text-green-600">+{channel.growth}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Product Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Product Performance</CardTitle>
            <CardDescription>
              Revenue and growth by product category
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {productPerformance.map((product, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <h4 className="font-medium mb-2">{product.product}</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Revenue</span>
                      <span className="font-medium">${product.revenue.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-green-600 h-2 rounded-full" 
                          style={{ width: `${product.percentage}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-muted-foreground">{product.percentage}%</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <TrendingUp className="h-3 w-3 text-green-600" />
                      <span className="text-xs text-green-600">+{product.growth}% growth</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Customer Insights */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Customer Insights</CardTitle>
              <CardDescription>
                Key customer metrics and behavior
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Total Customers</span>
                      <span className="font-medium">{customerInsights.totalCustomers.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">New Customers</span>
                      <span className="font-medium text-green-600">+{customerInsights.newCustomers}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Returning</span>
                      <span className="font-medium">{customerInsights.returningCustomers.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Avg Order Value</span>
                      <span className="font-medium">${customerInsights.averageOrderValue}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Lifetime Value</span>
                      <span className="font-medium">${customerInsights.customerLifetimeValue}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Retention Rate</span>
                      <span className="font-medium text-green-600">{customerInsights.retentionRate}%</span>
                    </div>
                  </div>
                </div>
                
                <div className="pt-2 border-t">
                  <h4 className="font-medium mb-2">Customer Segments</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Regular Customers</span>
                      <span className="text-muted-foreground">45%</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Occasional Buyers</span>
                      <span className="text-muted-foreground">35%</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>New Customers</span>
                      <span className="text-muted-foreground">20%</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Performance Metrics</CardTitle>
              <CardDescription>
                Operational and efficiency metrics
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Inventory Turnover</span>
                      <span className="font-medium">8.2x</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Order Fulfillment</span>
                      <span className="font-medium text-green-600">96%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Unit Efficiency</span>
                      <span className="font-medium">87%</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Marketing ROI</span>
                      <span className="font-medium text-green-600">245%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Social Reach</span>
                      <span className="font-medium">125K</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Conversion Rate</span>
                      <span className="font-medium">3.2%</span>
                    </div>
                  </div>
                </div>
                
                <div className="pt-2 border-t">
                  <h4 className="font-medium mb-2">Growth Indicators</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-1">
                        <Zap className="h-3 w-3 text-green-600" />
                        <span>Revenue Growth</span>
                      </div>
                      <span className="text-green-600">+18%</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-1">
                        <Users className="h-3 w-3 text-blue-600" />
                        <span>Customer Growth</span>
                      </div>
                      <span className="text-blue-600">+15%</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-1">
                        <Target className="h-3 w-3 text-purple-600" />
                        <span>Market Expansion</span>
                      </div>
                      <span className="text-purple-600">+22%</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Real-time Metrics */}
        <Card>
          <CardHeader>
            <CardTitle>Real-time Metrics</CardTitle>
            <CardDescription>
              Live business performance indicators
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-green-600">142</div>
                <div className="text-sm text-muted-foreground">Active Orders</div>
                <div className="text-xs text-green-600">+12% from yesterday</div>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-blue-600">$3,420</div>
                <div className="text-sm text-muted-foreground">Today's Revenue</div>
                <div className="text-xs text-blue-600">+8% from average</div>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-purple-600">89%</div>
                <div className="text-sm text-muted-foreground">Customer Satisfaction</div>
                <div className="text-xs text-purple-600">Stable</div>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-orange-600">24</div>
                <div className="text-sm text-muted-foreground">Active Units</div>
                <div className="text-xs text-orange-600">All operational</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}