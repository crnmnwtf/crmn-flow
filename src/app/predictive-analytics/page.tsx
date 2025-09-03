"use client"

import { MainLayout } from "@/components/layout/MainLayout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  TrendingUp, 
  Brain, 
  Target, 
  BarChart3, 
  Users,
  DollarSign,
  Package,
  AlertTriangle,
  CheckCircle,
  RefreshCw,
  Download,
  Calendar,
  Activity,
  Zap
} from "lucide-react"
import { useState, useEffect } from "react"

interface ForecastData {
  predictedValues: number[]
  confidence: number
  seasonality: number[]
  trend: number
  recommendations: string[]
}

interface ChurnData {
  customerId: string
  riskScore: number
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
  factors: string[]
  recommendations: string[]
}

interface PricingData {
  productId: string
  currentPrice: number
  optimalPrice: number
  expectedDemand: number
  expectedRevenue: number
  confidence: number
  priceElasticity: number
}

interface InventoryData {
  productId: string
  predictedDemand: number[]
  recommendedStock: number
  safetyStock: number
  reorderPoint: number
  confidence: number
}

export default function PredictiveAnalyticsDashboard() {
  const [forecastData, setForecastData] = useState<ForecastData | null>(null)
  const [churnData, setChurnData] = useState<ChurnData[]>([])
  const [pricingData, setPricingData] = useState<PricingData[]>([])
  const [inventoryData, setInventoryData] = useState<InventoryData[]>([])
  const [businessInsights, setBusinessInsights] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadAllData()
  }, [])

  const loadAllData = async () => {
    setLoading(true)
    try {
      // Simulate API calls to predictive engine
      const mockForecast: ForecastData = {
        predictedValues: [45000, 52000, 48000, 61000, 58000, 67000, 72000, 69000, 75000, 82000, 78000, 85000],
        confidence: 87,
        seasonality: [0.8, 0.9, 0.7, 1.1, 1.0, 1.2, 1.3, 1.1, 1.4, 1.5, 1.3, 1.6],
        trend: 12.5,
        recommendations: [
          "Increase production capacity for Q4 holiday season",
          "Focus on mobile unit expansion in high-growth areas",
          "Implement dynamic pricing for peak demand periods"
        ]
      }

      const mockChurn: ChurnData[] = [
        {
          customerId: "CUST001",
          riskScore: 85,
          riskLevel: "HIGH",
          factors: ["Decreased purchase frequency", "Negative feedback", "Competitor engagement"],
          recommendations: ["Personalized retention offer", "Customer success outreach", "Loyalty program enhancement"]
        },
        {
          customerId: "CUST002",
          riskScore: 45,
          riskLevel: "MEDIUM",
          factors: ["Seasonal purchase pattern", "Price sensitivity"],
          recommendations: ["Seasonal promotions", "Value bundle offerings"]
        }
      ]

      const mockPricing: PricingData[] = [
        {
          productId: "CLASSIC_CORN",
          currentPrice: 12.50,
          optimalPrice: 13.75,
          expectedDemand: 8500,
          expectedRevenue: 116875,
          confidence: 92,
          priceElasticity: -1.2
        },
        {
          productId: "CARAMEL_FLAVOR",
          currentPrice: 15.00,
          optimalPrice: 16.25,
          expectedDemand: 6200,
          expectedRevenue: 100750,
          confidence: 88,
          priceElasticity: -0.9
        }
      ]

      const mockInventory: InventoryData[] = [
        {
          productId: "CLASSIC_CORN",
          predictedDemand: [8500, 9200, 8800, 9500],
          recommendedStock: 12000,
          safetyStock: 2500,
          reorderPoint: 8000,
          confidence: 91
        },
        {
          productId: "CARAMEL_FLAVOR",
          predictedDemand: [6200, 6800, 6500, 7100],
          recommendedStock: 9000,
          safetyStock: 2000,
          reorderPoint: 6000,
          confidence: 87
        }
      ]

      const mockInsights = {
        health: "Business health is excellent with 40% YoY growth",
        opportunities: ["Mobile unit expansion", "Product line extension", "Strategic partnerships"],
        strategies: ["Dynamic pricing implementation", "Inventory optimization", "Customer retention programs"],
        growth: "Projected 45% growth in next 12 months",
        risks: ["Supply chain disruptions", "Competitive pressure", "Raw material cost fluctuations"]
      }

      setForecastData(mockForecast)
      setChurnData(mockChurn)
      setPricingData(mockPricing)
      setInventoryData(mockInventory)
      setBusinessInsights(mockInsights)
    } catch (error) {
      console.error("Error loading predictive data:", error)
    } finally {
      setLoading(false)
    }
  }

  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel) {
      case "LOW": return "bg-green-100 text-green-800"
      case "MEDIUM": return "bg-yellow-100 text-yellow-800"
      case "HIGH": return "bg-orange-100 text-orange-800"
      case "CRITICAL": return "bg-red-100 text-red-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight flex items-center space-x-2">
              <Brain className="h-8 w-8 text-purple-600" />
              <span>Predictive Analytics</span>
              <Badge className="bg-purple-100 text-purple-800">
                <Zap className="h-3 w-3 mr-1" />
                AI-Powered
              </Badge>
            </h1>
            <p className="text-muted-foreground">
              Advanced forecasting and predictive insights for your business
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button onClick={loadAllData} disabled={loading}>
              <RefreshCw className={`mr-2 h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh Data
            </Button>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Business Insights */}
        {businessInsights && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Activity className="h-5 w-5" />
                <span>Business Health & Insights</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="font-medium text-sm">Health Status</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{businessInsights.health}</p>
                </div>
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <Target className="h-4 w-4 text-blue-600" />
                    <span className="font-medium text-sm">Opportunities</span>
                  </div>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {businessInsights.opportunities.slice(0, 2).map((opp: string, index: number) => (
                      <li key={index}>• {opp}</li>
                    ))}
                  </ul>
                </div>
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <TrendingUp className="h-4 w-4 text-purple-600" />
                    <span className="font-medium text-sm">Strategies</span>
                  </div>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {businessInsights.strategies.slice(0, 2).map((strategy: string, index: number) => (
                      <li key={index}>• {strategy}</li>
                    ))}
                  </ul>
                </div>
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <BarChart3 className="h-4 w-4 text-green-600" />
                    <span className="font-medium text-sm">Growth</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{businessInsights.growth}</p>
                </div>
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <AlertTriangle className="h-4 w-4 text-red-600" />
                    <span className="font-medium text-sm">Risks</span>
                  </div>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {businessInsights.risks.slice(0, 2).map((risk: string, index: number) => (
                      <li key={index}>• {risk}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Demand Forecasting */}
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5" />
                <span>Demand Forecasting</span>
                <Badge variant="outline">{forecastData?.confidence}% Confidence</Badge>
              </CardTitle>
              <CardDescription>
                12-month revenue prediction with AI-powered accuracy
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="h-48 bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <BarChart3 className="h-12 w-12 mx-auto text-purple-600 mb-2" />
                    <p className="text-sm text-muted-foreground">Interactive Forecast Chart</p>
                  </div>
                </div>
                
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-600">+12.5%</p>
                    <p className="text-sm text-muted-foreground">Trend</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-600">$850K</p>
                    <p className="text-sm text-muted-foreground">Peak Month</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-purple-600">87%</p>
                    <p className="text-sm text-muted-foreground">Accuracy</p>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-2">AI Recommendations</h4>
                  <ul className="space-y-1">
                    {forecastData?.recommendations.map((rec, index) => (
                      <li key={index} className="text-sm text-muted-foreground flex items-center space-x-2">
                        <CheckCircle className="h-3 w-3 text-green-600" />
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Customer Churn Prediction */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="h-5 w-5" />
                <span>Customer Churn Prediction</span>
              </CardTitle>
              <CardDescription>
                AI-powered customer retention analysis
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {churnData.map((customer, index) => (
                  <div key={customer.customerId} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-medium">Customer {customer.customerId}</h4>
                        <p className="text-sm text-muted-foreground">Risk Score: {customer.riskScore}/100</p>
                      </div>
                      <Badge className={getRiskColor(customer.riskLevel)}>
                        {customer.riskLevel}
                      </Badge>
                    </div>
                    
                    <div className="space-y-2">
                      <div>
                        <p className="text-sm font-medium mb-1">Risk Factors:</p>
                        <div className="flex flex-wrap gap-1">
                          {customer.factors.map((factor, factorIndex) => (
                            <Badge key={factorIndex} variant="outline" className="text-xs">
                              {factor}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <p className="text-sm font-medium mb-1">Recommendations:</p>
                        <ul className="space-y-1">
                          {customer.recommendations.slice(0, 2).map((rec, recIndex) => (
                            <li key={recIndex} className="text-sm text-muted-foreground flex items-center space-x-2">
                              <Target className="h-3 w-3 text-blue-600" />
                              <span>{rec}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Price Optimization & Inventory */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Price Optimization */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <DollarSign className="h-5 w-5" />
                <span>Price Optimization</span>
              </CardTitle>
              <CardDescription>
                AI-recommended pricing for maximum revenue
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pricingData.map((product, index) => (
                  <div key={product.productId} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-medium">{product.productId.replace('_', ' ')}</h4>
                        <div className="flex items-center space-x-4 text-sm">
                          <span>Current: ${product.currentPrice.toFixed(2)}</span>
                          <span className="text-green-600">Optimal: ${product.optimalPrice.toFixed(2)}</span>
                          <Badge variant="outline">{product.confidence}% confidence</Badge>
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid gap-3 md:grid-cols-2">
                      <div>
                        <p className="text-sm text-muted-foreground">Expected Demand</p>
                        <p className="font-medium">{product.expectedDemand.toLocaleString()} units</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Expected Revenue</p>
                        <p className="font-medium">${product.expectedRevenue.toLocaleString()}</p>
                      </div>
                    </div>
                    
                    <div className="pt-2 border-t">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Price Elasticity</span>
                        <span className="font-medium">{product.priceElasticity}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Inventory Prediction */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Package className="h-5 w-5" />
                <span>Inventory Prediction</span>
              </CardTitle>
              <CardDescription>
                AI-powered inventory optimization
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {inventoryData.map((product, index) => (
                  <div key={product.productId} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-medium">{product.productId.replace('_', ' ')}</h4>
                        <Badge variant="outline">{product.confidence}% confidence</Badge>
                      </div>
                    </div>
                    
                    <div className="grid gap-3 md:grid-cols-3">
                      <div>
                        <p className="text-sm text-muted-foreground">Recommended Stock</p>
                        <p className="font-medium">{product.recommendedStock.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Safety Stock</p>
                        <p className="font-medium">{product.safetyStock.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Reorder Point</p>
                        <p className="font-medium">{product.reorderPoint.toLocaleString()}</p>
                      </div>
                    </div>
                    
                    <div className="pt-2 border-t">
                      <p className="text-sm text-muted-foreground mb-1">30-Day Demand Forecast</p>
                      <div className="flex space-x-2">
                        {product.predictedDemand.slice(0, 4).map((demand, i) => (
                          <div key={i} className="text-center flex-1">
                            <p className="text-xs text-muted-foreground">Week {i + 1}</p>
                            <p className="text-sm font-medium">{demand.toLocaleString()}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Model Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Brain className="h-5 w-5" />
              <span>Model Performance Metrics</span>
            </CardTitle>
            <CardDescription>
              AI model accuracy and performance indicators
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-green-600">94.2%</div>
                <p className="text-sm text-muted-foreground">Forecast Accuracy</p>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div className="bg-green-600 h-2 rounded-full" style={{ width: "94.2%" }}></div>
                </div>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-blue-600">87.5%</div>
                <p className="text-sm text-muted-foreground">Churn Prediction</p>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: "87.5%" }}></div>
                </div>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-purple-600">91.8%</div>
                <p className="text-sm text-muted-foreground">Price Optimization</p>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div className="bg-purple-600 h-2 rounded-full" style={{ width: "91.8%" }}></div>
                </div>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-orange-600">89.3%</div>
                <p className="text-sm text-muted-foreground">Inventory Accuracy</p>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div className="bg-orange-600 h-2 rounded-full" style={{ width: "89.3%" }}></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}