"use client"

import { MainLayout } from "@/components/layout/MainLayout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  PieChart, 
  BarChart3,
  Plus,
  Search,
  Filter,
  Download,
  Calendar,
  CreditCard,
  Receipt,
  Wallet,
  AlertTriangle,
  CheckCircle
} from "lucide-react"
import { useState } from "react"

export default function FinancialDashboard() {
  const [searchTerm, setSearchTerm] = useState("")

  const financialRecords = [
    {
      id: 1,
      type: "INCOME",
      amount: 15000,
      description: "Mobile Unit Sales - March",
      category: "Sales",
      date: "2024-03-10",
      status: "COMPLETED"
    },
    {
      id: 2,
      type: "EXPENSE",
      amount: 3500,
      description: "Raw Materials Purchase",
      category: "Inventory",
      date: "2024-03-09",
      status: "COMPLETED"
    },
    {
      id: 3,
      type: "INCOME",
      amount: 8500,
      description: "Franchise Revenue - KLCC",
      category: "Franchise",
      date: "2024-03-08",
      status: "COMPLETED"
    },
    {
      id: 4,
      type: "EXPENSE",
      amount: 2200,
      description: "Marketing Campaign",
      category: "Marketing",
      date: "2024-03-07",
      status: "PENDING"
    },
    {
      id: 5,
      type: "INVESTMENT",
      amount: 25000,
      description: "New Mobile Unit Equipment",
      category: "Capital",
      date: "2024-03-05",
      status: "COMPLETED"
    }
  ]

  const financialSummary = {
    totalIncome: 331000,
    totalExpenses: 198000,
    netProfit: 133000,
    profitMargin: 40.2,
    cashBalance: 89000,
    accountsReceivable: 25000,
    accountsPayable: 15000
  }

  const budgetCategories = [
    { category: "Operations", budget: 80000, spent: 65000, remaining: 15000, percentage: 81 },
    { category: "Marketing", budget: 45000, spent: 38000, remaining: 7000, percentage: 84 },
    { category: "Inventory", budget: 60000, spent: 55000, remaining: 5000, percentage: 92 },
    { category: "Capital", budget: 30000, spent: 25000, remaining: 5000, percentage: 83 },
    { category: "R&D", budget: 20000, spent: 15000, remaining: 5000, percentage: 75 }
  ]

  const revenueStreams = [
    { stream: "Mobile Units", revenue: 125000, percentage: 38, growth: 15 },
    { stream: "Franchises", revenue: 98000, percentage: 30, growth: 12 },
    { stream: "Online Sales", revenue: 68000, percentage: 20, growth: 25 },
    { stream: "Events", revenue: 40000, percentage: 12, growth: 8 }
  ]

  const getTypeColor = (type: string) => {
    switch (type) {
      case "INCOME":
        return "bg-green-100 text-green-800"
      case "EXPENSE":
        return "bg-red-100 text-red-800"
      case "INVESTMENT":
        return "bg-blue-100 text-blue-800"
      case "LOAN":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "COMPLETED":
        return "bg-green-100 text-green-800"
      case "PENDING":
        return "bg-yellow-100 text-yellow-800"
      case "CANCELLED":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const filteredRecords = financialRecords.filter(record =>
    record.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.category.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Financial Management</h1>
            <p className="text-muted-foreground">
              Track finances, manage budgets, and monitor cash flow
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Transaction
            </Button>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Financial Summary */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Income</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                ${financialSummary.totalIncome.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                +18% from last period
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
              <TrendingDown className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">
                ${financialSummary.totalExpenses.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                +12% from last period
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Net Profit</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ${financialSummary.netProfit.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                {financialSummary.profitMargin}% profit margin
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Cash Balance</CardTitle>
              <Wallet className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ${financialSummary.cashBalance.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                Healthy cash position
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Revenue vs Expenses Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Revenue vs Expenses</CardTitle>
            <CardDescription>
              Monthly comparison of income and expenses
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] bg-gray-50 dark:bg-gray-800 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <BarChart3 className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                <p className="text-gray-500">Financial chart will be displayed here</p>
                <p className="text-sm text-gray-400">Integration with chart library</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Budget Management */}
        <Card>
          <CardHeader>
            <CardTitle>Budget Management</CardTitle>
            <CardDescription>
              Track budget utilization across categories
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {budgetCategories.map((budget, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{budget.category}</span>
                    <div className="flex items-center space-x-4 text-sm">
                      <span>${budget.spent.toLocaleString()} / ${budget.budget.toLocaleString()}</span>
                      <span className="text-muted-foreground">${budget.remaining.toLocaleString()} left</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-3">
                      <div 
                        className={`h-3 rounded-full ${
                          budget.percentage > 90 ? 'bg-red-600' : 
                          budget.percentage > 75 ? 'bg-yellow-600' : 'bg-green-600'
                        }`}
                        style={{ width: `${Math.min(budget.percentage, 100)}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium">{budget.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Financial Records */}
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <CardTitle>Financial Records</CardTitle>
                <CardDescription>
                  Recent transactions and financial activities
                </CardDescription>
              </div>
              <div className="flex items-center space-x-2">
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search transactions..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-64 pl-8"
                  />
                </div>
                <Button variant="outline" size="icon">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredRecords.map((record) => (
                <div key={record.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      record.type === "INCOME" ? "bg-green-100" : 
                      record.type === "EXPENSE" ? "bg-red-100" : 
                      "bg-blue-100"
                    }`}>
                      {record.type === "INCOME" ? (
                        <TrendingUp className="h-5 w-5 text-green-600" />
                      ) : record.type === "EXPENSE" ? (
                        <TrendingDown className="h-5 w-5 text-red-600" />
                      ) : (
                        <CreditCard className="h-5 w-5 text-blue-600" />
                      )}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="font-medium">{record.description}</h3>
                        <Badge className={getTypeColor(record.type)}>
                          {record.type}
                        </Badge>
                        <Badge className={getStatusColor(record.status)}>
                          {record.status}
                        </Badge>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <span>{record.category}</span>
                        <span>{record.date}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-lg font-semibold ${
                      record.type === "INCOME" ? "text-green-600" : 
                      record.type === "EXPENSE" ? "text-red-600" : "text-blue-600"
                    }`}>
                      {record.type === "INCOME" ? "+" : record.type === "EXPENSE" ? "-" : ""}
                      ${record.amount.toLocaleString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Revenue Streams & Financial Health */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Revenue Streams */}
          <Card>
            <CardHeader>
              <CardTitle>Revenue Streams</CardTitle>
              <CardDescription>
                Income breakdown by source
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {revenueStreams.map((stream, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{stream.stream}</span>
                      <span className="text-muted-foreground">${stream.revenue.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${stream.percentage}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-muted-foreground">{stream.percentage}%</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <TrendingUp className="h-3 w-3 text-green-600" />
                      <span className="text-xs text-green-600">+{stream.growth}% growth</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Financial Health */}
          <Card>
            <CardHeader>
              <CardTitle>Financial Health</CardTitle>
              <CardDescription>
                Key financial indicators and metrics
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Accounts Receivable</span>
                      <span className="font-medium">${financialSummary.accountsReceivable.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Accounts Payable</span>
                      <span className="font-medium">${financialSummary.accountsPayable.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Working Capital</span>
                      <span className="font-medium text-green-600">
                        ${(financialSummary.cashBalance + financialSummary.accountsReceivable - financialSummary.accountsPayable).toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Current Ratio</span>
                      <span className="font-medium text-green-600">2.5</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Quick Ratio</span>
                      <span className="font-medium text-green-600">1.8</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Debt-to-Equity</span>
                      <span className="font-medium text-green-600">0.3</span>
                    </div>
                  </div>
                </div>
                
                <div className="pt-2 border-t">
                  <h4 className="font-medium mb-2">Financial Alerts</h4>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Healthy cash flow position</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Profit margins above target</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <AlertTriangle className="h-4 w-4 text-yellow-600" />
                      <span>Marketing budget at 84% utilization</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  )
}