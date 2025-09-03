import { db } from "@/lib/db"
import ZAI from 'z-ai-web-dev-sdk'

export interface ForecastResult {
  predictedValues: number[]
  confidence: number
  seasonality: number[]
  trend: number
  recommendations: string[]
}

export interface ChurnRisk {
  customerId: string
  riskScore: number
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
  factors: string[]
  recommendations: string[]
}

export interface OptimalPricing {
  productId: string
  currentPrice: number
  optimalPrice: number
  expectedDemand: number
  expectedRevenue: number
  confidence: number
  priceElasticity: number
}

export interface InventoryForecast {
  productId: string
  predictedDemand: number[]
  recommendedStock: number
  safetyStock: number
  reorderPoint: number
  confidence: number
}

export class PredictiveEngine {
  private zai: any

  constructor() {
    this.initializeAI()
  }

  private async initializeAI() {
    try {
      this.zai = await ZAI.create()
    } catch (error) {
      console.error("Failed to initialize AI:", error)
    }
  }

  // Demand Forecasting using Multiple Models
  async demandForecasting(historicalData: any[]): Promise<ForecastResult> {
    try {
      if (!this.zai) await this.initializeAI()

      const prompt = `
        Analyze the following sales data and provide demand forecasting:
        
        Historical Data: ${JSON.stringify(historicalData)}
        
        Provide:
        1. Predicted values for next 12 periods
        2. Confidence level (0-100)
        3. Seasonality pattern (array of 12 values)
        4. Trend direction (number)
        5. Strategic recommendations
        
        Format response as JSON with keys: predictedValues, confidence, seasonality, trend, recommendations
      `

      const completion = await this.zai.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: 'You are an expert in time series forecasting and demand prediction. Provide accurate forecasts based on historical data patterns.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.3,
        max_tokens: 1000
      })

      const response = completion.choices[0]?.message?.content || '{}'
      return JSON.parse(response)
    } catch (error) {
      console.error("Error in demand forecasting:", error)
      return this.getFallbackForecast()
    }
  }

  // Customer Churn Prediction
  async customerChurnPrediction(customerData: any[]): Promise<ChurnRisk[]> {
    try {
      if (!this.zai) await this.initializeAI()

      const prompt = `
        Analyze customer data and predict churn risk:
        
        Customer Data: ${JSON.stringify(customerData)}
        
        For each customer, provide:
        1. Risk score (0-100)
        2. Risk level (LOW, MEDIUM, HIGH, CRITICAL)
        3. Contributing factors
        4. Retention recommendations
        
        Format response as JSON array of objects with keys: customerId, riskScore, riskLevel, factors, recommendations
      `

      const completion = await this.zai.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: 'You are an expert in customer churn prediction and retention strategies. Analyze customer behavior patterns to identify churn risk.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.3,
        max_tokens: 1500
      })

      const response = completion.choices[0]?.message?.content || '[]'
      return JSON.parse(response)
    } catch (error) {
      console.error("Error in churn prediction:", error)
      return []
    }
  }

  // Price Optimization
  async priceOptimization(marketData: any[]): Promise<OptimalPricing[]> {
    try {
      if (!this.zai) await this.initializeAI()

      const prompt = `
        Analyze market data and provide optimal pricing recommendations:
        
        Market Data: ${JSON.stringify(marketData)}
        
        For each product, provide:
        1. Current price
        2. Optimal price
        3. Expected demand at optimal price
        4. Expected revenue
        5. Confidence level (0-100)
        6. Price elasticity
        
        Format response as JSON array of objects with keys: productId, currentPrice, optimalPrice, expectedDemand, expectedRevenue, confidence, priceElasticity
      `

      const completion = await this.zai.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: 'You are an expert in pricing strategy and revenue optimization. Use market data to recommend optimal pricing.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.3,
        max_tokens: 1200
      })

      const response = completion.choices[0]?.message?.content || '[]'
      return JSON.parse(response)
    } catch (error) {
      console.error("Error in price optimization:", error)
      return []
    }
  }

  // Inventory Prediction
  async inventoryPrediction(salesData: any[]): Promise<InventoryForecast[]> {
    try {
      if (!this.zai) await this.initializeAI()

      const prompt = `
        Analyze sales data and provide inventory forecasts:
        
        Sales Data: ${JSON.stringify(salesData)}
        
        For each product, provide:
        1. Predicted demand for next 30 days
        2. Recommended stock level
        3. Safety stock level
        4. Reorder point
        5. Confidence level (0-100)
        
        Format response as JSON array of objects with keys: productId, predictedDemand, recommendedStock, safetyStock, reorderPoint, confidence
      `

      const completion = await this.zai.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: 'You are an expert in inventory management and demand forecasting. Optimize inventory levels to minimize costs while maximizing availability.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.3,
        max_tokens: 1200
      })

      const response = completion.choices[0]?.message?.content || '[]'
      return JSON.parse(response)
    } catch (error) {
      console.error("Error in inventory prediction:", error)
      return []
    }
  }

  // Get real-time business metrics
  async getBusinessMetrics() {
    try {
      const [financialRecords, campaigns, mobileUnits, franchises] = await Promise.all([
        db.financialRecord.findMany({ take: 100 }),
        db.campaign.findMany({ take: 50 }),
        db.mobileUnit.findMany({ take: 20 }),
        db.franchise.findMany({ take: 20 })
      ])

      const totalIncome = financialRecords
        .filter(record => record.type === "INCOME")
        .reduce((sum, record) => sum + record.amount, 0)

      const totalExpenses = financialRecords
        .filter(record => record.type === "EXPENSE")
        .reduce((sum, record) => sum + record.amount, 0)

      return {
        totalIncome,
        totalExpenses,
        netProfit: totalIncome - totalExpenses,
        activeCampaigns: campaigns.filter(c => c.status === "ACTIVE").length,
        activeMobileUnits: mobileUnits.filter(u => u.status === "ACTIVE").length,
        activeFranchises: franchises.filter(f => f.status === "ACTIVE").length,
        totalRecords: financialRecords.length
      }
    } catch (error) {
      console.error("Error getting business metrics:", error)
      return null
    }
  }

  // Generate comprehensive business insights
  async generateBusinessInsights() {
    try {
      const metrics = await this.getBusinessMetrics()
      if (!metrics) return null

      if (!this.zai) await this.initializeAI()

      const prompt = `
        Analyze the following business metrics and provide strategic insights:
        
        Business Metrics: ${JSON.stringify(metrics)}
        
        Provide insights on:
        1. Overall business health
        2. Revenue optimization opportunities
        3. Cost reduction strategies
        4. Growth recommendations
        5. Risk factors and mitigation
        
        Format response as JSON with keys: health, opportunities, strategies, growth, risks
      `

      const completion = await this.zai.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: 'You are a strategic business analyst providing actionable insights for business growth and optimization.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.4,
        max_tokens: 1000
      })

      const response = completion.choices[0]?.message?.content || '{}'
      return JSON.parse(response)
    } catch (error) {
      console.error("Error generating business insights:", error)
      return null
    }
  }

  private getFallbackForecast(): ForecastResult {
    return {
      predictedValues: Array(12).fill(0),
      confidence: 50,
      seasonality: Array(12).fill(0),
      trend: 0,
      recommendations: ["Unable to generate forecast. Please check your data."]
    }
  }
}

export const predictiveEngine = new PredictiveEngine()