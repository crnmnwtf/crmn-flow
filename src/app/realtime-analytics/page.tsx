"use client"

import { MainLayout } from "@/components/layout/MainLayout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Activity, 
  Zap, 
  AlertTriangle, 
  TrendingUp, 
  TrendingDown,
  RefreshCw,
  BarChart3,
  Users,
  DollarSign,
  Package,
  MapPin,
  Clock,
  CheckCircle,
  AlertCircle
} from "lucide-react"
import { useState, useEffect } from "react"

interface RealTimeMetrics {
  timestamp: Date
  metrics: {
    totalSales: number
    activeUsers: number
    conversionRate: number
    averageOrderValue: number
    inventoryLevels: Record<string, number>
    mobileUnitStatus: Record<string, any>
  }
  alerts: Alert[]
}

interface Alert {
  id: string
  type: 'ANOMALY' | 'THRESHOLD' | 'TREND'
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
  message: string
  metric: string
  value: number
  threshold?: number
  timestamp: Date
  recommendations: string[]
}

export default function RealTimeAnalyticsDashboard() {
  const [metrics, setMetrics] = useState<RealTimeMetrics | null>(null)
  const [isConnected, setIsConnected] = useState(false)
  const [alerts, setAlerts] = useState<Alert[]>([])
  const [historicalData, setHistoricalData] = useState<any[]>([])

  useEffect(() => {
    // Simulate real-time data updates
    const interval = setInterval(() => {
      generateRealTimeData()
    }, 5000)

    // Initial data load
    generateRealTimeData()

    return () => clearInterval(interval)
  }, [])

  const generateRealTimeData = () => {
    const newMetrics: RealTimeMetrics = {
      timestamp: new Date(),
      metrics: {
        totalSales: Math.floor(Math.random() * 50000) + 20000,
        activeUsers: Math.floor(Math.random() * 1000) + 500,
        conversionRate: Math.random() * 0.1 + 0.02,
        averageOrderValue: Math.random() * 30 + 15,
        inventoryLevels: {
          'Classic Corn': Math.floor(Math.random() * 500) + 200,
          'Caramel Flavor': Math.floor(Math.random() * 300) + 100,
          'Chocolate': Math.floor(Math.random() * 200) + 50
        },
        mobileUnitStatus: {
          'CRN-001': {
            location: 'Kuala Lumpur',
            currentLoad: Math.floor(Math.random() * 100),
            capacity: 100,
            lastUpdate: new Date()
          },
          'CRN-002': {
            location: 'Petaling Jaya',
            currentLoad: Math.floor(Math.random() * 100),
            capacity: 100,
            lastUpdate: new Date()
          },
          'CRN-003': {
            location: 'George Town',
            currentLoad: Math.floor(Math.random() * 100),
            capacity: 100,
            lastUpdate: new Date()
          }
        }
      },
      alerts: generateRandomAlerts()
    }

    setMetrics(newMetrics)
    setAlerts(newMetrics.alerts)
    
    // Update historical data
    setHistoricalData(prev => {
      const newData = [...prev, {
        timestamp: newMetrics.timestamp,
        sales: newMetrics.metrics.totalSales,
        users: newMetrics.metrics.activeUsers,
        conversion: newMetrics.metrics.conversionRate
      }]
      return newData.slice(-20) // Keep last 20 data points
    })

    setIsConnected(true)
  }

  const generateRandomAlerts = (): Alert[] => {
    const alertTypes = ['THRESHOLD', 'ANOMALY', 'TREND']
    const severities = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']
    
    if (Math.random() > 0.7) { // 30% chance of generating an alert
      return [{
        id: `alert-${Date.now()}`,
        type: alertTypes[Math.floor(Math.random() * alertTypes.length)] as any,
        severity: severities[Math.floor(Math.random() * severities.length)] as any,
        message: 'Unusual activity detected',
        metric: 'totalSales',
        value: Math.random() * 50000,
        threshold: 30000,
        timestamp: new Date(),
        recommendations: [
          'Investigate the cause',
          'Monitor closely',
          'Consider corrective action'
        ]
      }]
    }
    return []
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "LOW": return "bg-green-100 text-green-800"
      case "MEDIUM": return "bg-yellow-100 text-yellow-800"
      case "HIGH": return "bg-orange-100 text-orange-800"
      case "CRITICAL": return "bg-red-100 text-red-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(value)
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight flex items-center space-x-2">
              <Activity className="h-8 w-8 text-green-600" />
              <span>Real-time Analytics</span>
              <Badge className={isConnected ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                <Zap className={`h-3 w-3 mr-1 ${isConnected ? '' : 'animate-pulse'}`} />
                {isConnected ? 'Live' : 'Connecting...'}
              </Badge>
            </h1>
            <p className="text-muted-foreground">
              Real-time business metrics and anomaly detection
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline">
              <RefreshCw className="mr-2 h-4 w-4" />
              Refresh
            </Button>
            <Button>
              <BarChart3 className="mr-2 h-4 w-4" />
              Export Data
            </Button>
          </div>
        </div>

        {/* Real-time Metrics Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Sales</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {metrics ? formatCurrency(metrics.metrics.totalSales) : '$0'}
              </div>
              <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                <span>Live</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">
                {metrics ? metrics.metrics.activeUsers.toLocaleString() : '0'}
              </div>
              <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                <span>Live</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">
                {metrics ? `${(metrics.metrics.conversionRate * 100).toFixed(1)}%` : '0%'}
              </div>
              <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                <span>Live</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Order Value</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">
                {metrics ? formatCurrency(metrics.metrics.averageOrderValue) : '$0'}
              </div>
              <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                <span>Live</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Alerts Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5" />
              <span>Real-time Alerts</span>
              <Badge variant="outline">{alerts.length} Active</Badge>
            </CardTitle>
            <CardDescription>
              System-generated alerts and notifications
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {alerts.length === 0 ? (
                <div className="flex items-center justify-center py-8 text-muted-foreground">
                  <CheckCircle className="h-8 w-8 mr-2 text-green-600" />
                  <span>No active alerts</span>
                </div>
              ) : (
                alerts.map((alert) => (
                  <div key={alert.id} className="flex items-start justify-between p-4 border rounded-lg">
                    <div className="flex items-start space-x-3">
                      <div className={`p-2 rounded-full ${
                        alert.severity === 'CRITICAL' ? 'bg-red-100' :
                        alert.severity === 'HIGH' ? 'bg-orange-100' :
                        alert.severity === 'MEDIUM' ? 'bg-yellow-100' : 'bg-green-100'
                      }`}>
                        <AlertTriangle className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <h4 className="font-medium">{alert.message}</h4>
                          <Badge className={getSeverityColor(alert.severity)}>
                            {alert.severity}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          {alert.metric}: {typeof alert.value === 'number' ? formatCurrency(alert.value) : alert.value}
                        </p>
                        <div className="space-y-1">
                          <p className="text-sm font-medium">Recommendations:</p>
                          <ul className="text-sm text-muted-foreground space-y-1">
                            {alert.recommendations.slice(0, 2).map((rec, index) => (
                              <li key={index} className="flex items-center space-x-2">
                                <CheckCircle className="h-3 w-3 text-green-600" />
                                <span>{rec}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {alert.timestamp.toLocaleTimeString()}
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* Mobile Units Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MapPin className="h-5 w-5" />
              <span>Mobile Units Status</span>
              <Badge variant="outline">Live Tracking</Badge>
            </CardTitle>
            <CardDescription>
              Real-time status and location of mobile units
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              {metrics && Object.entries(metrics.metrics.mobileUnitStatus).map(([unitId, status]: [string, any]) => (
                <div key={unitId} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium">{unitId}</h4>
                    <div className="flex items-center space-x-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-xs text-muted-foreground">Live</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Location:</span>
                      <span>{status.location}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Load:</span>
                      <span>{status.currentLoad}/{status.capacity}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{ width: `${(status.currentLoad / status.capacity) * 100}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Last Update:</span>
                      <span>{new Date(status.lastUpdate).toLocaleTimeString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Inventory Levels */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Package className="h-5 w-5" />
              <span>Inventory Levels</span>
              <Badge variant="outline">Real-time</Badge>
            </CardTitle>
            <CardDescription>
              Current stock levels across all products
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              {metrics && Object.entries(metrics.metrics.inventoryLevels).map(([product, quantity]: [string, number]) => (
                <div key={product} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium">{product.replace('_', ' ')}</h4>
                    <Badge variant={quantity < 100 ? "destructive" : "secondary"}>
                      {quantity < 100 ? "Low Stock" : "In Stock"}
                    </Badge>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-2xl font-bold mb-2">{quantity}</div>
                    <div className="text-sm text-muted-foreground">Units Available</div>
                  </div>
                  
                  <div className="mt-3">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          quantity < 100 ? 'bg-red-600' : 
                          quantity < 300 ? 'bg-yellow-600' : 'bg-green-600'
                        }`}
                        style={{ width: `${Math.min((quantity / 500) * 100, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Historical Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart3 className="h-5 w-5" />
              <span>Historical Trends</span>
            </CardTitle>
            <CardDescription>
              Real-time data trends over the last few minutes
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <BarChart3 className="h-12 w-12 mx-auto text-blue-600 mb-2" />
                <p className="text-sm text-muted-foreground">Real-time Chart Visualization</p>
                <p className="text-xs text-muted-foreground">Sales, Users, and Conversion Rate Trends</p>
              </div>
            </div>
            
            <div className="grid gap-4 md:grid-cols-3 mt-4">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Data Points</p>
                <p className="text-lg font-semibold">{historicalData.length}</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Update Frequency</p>
                <p className="text-lg font-semibold">5 seconds</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Latency</p>
                <p className="text-lg font-semibold">&lt;100ms</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}