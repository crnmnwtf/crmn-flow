import { Server } from "socket.io"
import { db } from "@/lib/db"

export interface StreamingData {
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

export interface Alert {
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

export interface AnomalyAlert {
  id: string
  metric: string
  expectedValue: number
  actualValue: number
  deviation: number
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
  timestamp: Date
  description: string
  actionRequired: boolean
}

export class RealTimeAnalytics {
  private io: Server
  private metricsCache: Map<string, any> = new Map()
  private alertThresholds: Map<string, { min: number; max: number }> = new Map()
  private historicalData: Map<string, number[]> = new Map()

  constructor(io: Server) {
    this.io = io
    this.initializeThresholds()
    this.startDataCollection()
    this.startAnomalyDetection()
  }

  private initializeThresholds() {
    this.alertThresholds.set('totalSales', { min: 1000, max: 50000 })
    this.alertThresholds.set('conversionRate', { min: 0.01, max: 0.15 })
    this.alertThresholds.set('averageOrderValue', { min: 10, max: 100 })
    this.alertThresholds.set('inventoryLevel', { min: 10, max: 1000 })
  }

  private async startDataCollection() {
    setInterval(async () => {
      try {
        const metrics = await this.collectMetrics()
        const alerts = this.checkThresholds(metrics)
        
        const streamingData: StreamingData = {
          timestamp: new Date(),
          metrics,
          alerts
        }

        // Emit to all connected clients
        this.io.emit('metrics-update', streamingData)
        
        // Cache metrics
        this.metricsCache.set('latest', streamingData)
        
        // Store historical data
        this.updateHistoricalData(metrics)

      } catch (error) {
        console.error("Error collecting real-time metrics:", error)
      }
    }, 5000) // Update every 5 seconds
  }

  private async collectMetrics() {
    try {
      const [financialRecords, mobileUnits, inventory] = await Promise.all([
        db.financialRecord.findMany({ 
          where: { date: { gte: new Date(Date.now() - 24 * 60 * 60 * 1000) } },
          take: 100
        }),
        db.mobileUnit.findMany({ take: 20 }),
        db.inventory.findMany({ take: 50 })
      ])

      // Calculate real-time metrics
      const todaySales = financialRecords
        .filter(record => record.type === "INCOME")
        .reduce((sum, record) => sum + record.amount, 0)

      const activeUnits = mobileUnits.filter(unit => unit.status === "ACTIVE")
      
      const inventoryLevels = inventory.reduce((acc, item) => {
        acc[item.productName] = item.quantity
        return acc
      }, {} as Record<string, number>)

      const mobileUnitStatus = activeUnits.reduce((acc, unit) => {
        acc[unit.name] = {
          location: unit.location,
          currentLoad: unit.currentLoad,
          capacity: unit.capacity,
          lastUpdate: new Date()
        }
        return acc
      }, {} as Record<string, any>)

      return {
        totalSales: todaySales,
        activeUsers: Math.floor(Math.random() * 1000) + 500, // Simulated
        conversionRate: Math.random() * 0.1 + 0.02, // Simulated
        averageOrderValue: todaySales / Math.max(financialRecords.length, 1),
        inventoryLevels,
        mobileUnitStatus
      }
    } catch (error) {
      console.error("Error collecting metrics:", error)
      return this.getFallbackMetrics()
    }
  }

  private checkThresholds(metrics: any): Alert[] {
    const alerts: Alert[] = []

    // Check sales thresholds
    const salesThreshold = this.alertThresholds.get('totalSales')
    if (salesThreshold) {
      if (metrics.totalSales < salesThreshold.min) {
        alerts.push({
          id: `sales-low-${Date.now()}`,
          type: 'THRESHOLD',
          severity: 'MEDIUM',
          message: 'Sales below minimum threshold',
          metric: 'totalSales',
          value: metrics.totalSales,
          threshold: salesThreshold.min,
          timestamp: new Date(),
          recommendations: [
            'Launch promotional campaign',
            'Check mobile unit operations',
            'Review pricing strategy'
          ]
        })
      }
    }

    // Check inventory levels
    Object.entries(metrics.inventoryLevels).forEach(([product, level]) => {
      const inventoryThreshold = this.alertThresholds.get('inventoryLevel')
      if (inventoryThreshold && level < inventoryThreshold.min) {
        alerts.push({
          id: `inventory-low-${product}-${Date.now()}`,
          type: 'THRESHOLD',
          severity: 'HIGH',
          message: `Low inventory for ${product}`,
          metric: 'inventoryLevel',
          value: level as number,
          threshold: inventoryThreshold.min,
          timestamp: new Date(),
          recommendations: [
            'Reorder immediately',
            'Contact suppliers',
            'Consider alternative products'
          ]
        })
      }
    })

    return alerts
  }

  private startAnomalyDetection() {
    setInterval(() => {
      this.detectAnomalies()
    }, 30000) // Check every 30 seconds
  }

  private async detectAnomalies() {
    try {
      const metrics = await this.collectMetrics()
      const anomalies: AnomalyAlert[] = []

      // Simple anomaly detection based on historical data
      Object.entries(metrics).forEach(([key, value]) => {
        if (typeof value === 'number') {
          const historical = this.historicalData.get(key) || []
          if (historical.length > 10) {
            const mean = historical.reduce((a, b) => a + b, 0) / historical.length
            const stdDev = Math.sqrt(
              historical.reduce((sq, n) => sq + Math.pow(n - mean, 2), 0) / historical.length
            )
            
            const zScore = Math.abs((value - mean) / stdDev)
            
            if (zScore > 2) {
              anomalies.push({
                id: `anomaly-${key}-${Date.now()}`,
                metric: key,
                expectedValue: mean,
                actualValue: value,
                deviation: zScore,
                severity: zScore > 3 ? 'HIGH' : 'MEDIUM',
                timestamp: new Date(),
                description: `Unusual ${key} detected: ${value} (expected: ${mean.toFixed(2)})`,
                actionRequired: zScore > 2.5
              })
            }
          }
        }
      })

      if (anomalies.length > 0) {
        this.io.emit('anomaly-alert', { anomalies, timestamp: new Date() })
      }

    } catch (error) {
      console.error("Error in anomaly detection:", error)
    }
  }

  private updateHistoricalData(metrics: any) {
    Object.entries(metrics).forEach(([key, value]) => {
      if (typeof value === 'number') {
        const historical = this.historicalData.get(key) || []
        historical.push(value)
        
        // Keep only last 100 data points
        if (historical.length > 100) {
          historical.shift()
        }
        
        this.historicalData.set(key, historical)
      }
    })
  }

  private getFallbackMetrics() {
    return {
      totalSales: 25000,
      activeUsers: 750,
      conversionRate: 0.05,
      averageOrderValue: 25.50,
      inventoryLevels: {
        'Classic Corn': 500,
        'Caramel Flavor': 300,
        'Chocolate': 200
      },
      mobileUnitStatus: {}
    }
  }

  // Public methods for API access
  getLatestMetrics(): StreamingData | null {
    return this.metricsCache.get('latest') || null
  }

  getHistoricalData(metric: string, limit: number = 50): number[] {
    const data = this.historicalData.get(metric) || []
    return data.slice(-limit)
  }

  updateThreshold(metric: string, min: number, max: number) {
    this.alertThresholds.set(metric, { min, max })
  }

  // Real-time event handlers
  handleMobileUnitUpdate(unitId: string, status: any) {
    this.io.emit('mobile-unit-update', { unitId, status, timestamp: new Date() })
  }

  handleInventoryUpdate(productId: string, quantity: number) {
    this.io.emit('inventory-update', { productId, quantity, timestamp: new Date() })
  }

  handleSalesUpdate(salesData: any) {
    this.io.emit('sales-update', { ...salesData, timestamp: new Date() })
  }
}

let realTimeAnalyticsInstance: RealTimeAnalytics | null = null

export function initializeRealTimeAnalytics(io: Server): RealTimeAnalytics {
  if (!realTimeAnalyticsInstance) {
    realTimeAnalyticsInstance = new RealTimeAnalytics(io)
  }
  return realTimeAnalyticsInstance
}

export function getRealTimeAnalytics(): RealTimeAnalytics | null {
  return realTimeAnalyticsInstance
}