"use client"

import { MainLayout } from "@/components/layout/MainLayout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { 
  User, 
  Target, 
  Gift, 
  Star, 
  TrendingUp,
  RefreshCw,
  Search,
  Filter,
  Heart,
  ShoppingCart,
  Percent,
  Zap,
  Crown,
  Sparkles,
  BarChart3,
  Users,
  DollarSign
} from "lucide-react"
import { useState, useEffect } from "react"

interface CustomerProfile {
  id: string
  demographicData: {
    age: number
    location: string
    income: string
    preferences: string[]
  }
  behavioralData: {
    purchaseFrequency: number
    averageOrderValue: number
    preferredProducts: string[]
    visitFrequency: number
    lastVisit: Date
  }
  segmentation: {
    primarySegment: string
    loyaltyScore: number
    customerLifetimeValue: number
    churnRisk: number
  }
  personalizationScore: number
}

interface PersonalizedOffer {
  id: string
  customerId: string
  offerType: 'DISCOUNT' | 'FREE_ITEM' | 'LOYALTY_POINTS' | 'EXPERIENCE'
  title: string
  description: string
  value: number
  confidence: number
  predictedConversion: number
}

interface ProductRecommendation {
  productId: string
  productName: string
  score: number
  reason: string
  confidence: number
  category: string
  priceRange: {
    min: number
    max: number
  }
}

interface PersonalizedPrice {
  productId: string
  basePrice: number
  personalizedPrice: number
  discount: number
  reason: string
  confidence: number
}

export default function PersonalizationDashboard() {
  const [selectedCustomer, setSelectedCustomer] = useState<string>("CUST001")
  const [customerProfile, setCustomerProfile] = useState<CustomerProfile | null>(null)
  const [personalizedOffers, setPersonalizedOffers] = useState<PersonalizedOffer[]>([])
  const [productRecommendations, setProductRecommendations] = useState<ProductRecommendation[]>([])
  const [personalizedPrices, setPersonalizedPrices] = useState<PersonalizedPrice[]>([])
  const [loading, setLoading] = useState(false)

  // Mock customer data
  const customers = [
    { id: "CUST001", name: "Ahmad Hassan", email: "ahmad@email.com", segment: "VIP" },
    { id: "CUST002", name: "Siti Aminah", email: "siti@email.com", segment: "Regular" },
    { id: "CUST003", name: "Raj Kumar", email: "raj@email.com", segment: "Premium" },
    { id: "CUST004", name: "Lim Mei Lin", email: "lim@email.com", segment: "New" }
  ]

  useEffect(() => {
    loadCustomerData()
  }, [selectedCustomer])

  const loadCustomerData = async () => {
    setLoading(true)
    try {
      // Simulate API calls
      const mockProfile: CustomerProfile = {
        id: selectedCustomer,
        demographicData: {
          age: 32,
          location: "Kuala Lumpur",
          income: "MID",
          preferences: ["Sweet", "Traditional", "Healthy"]
        },
        behavioralData: {
          purchaseFrequency: 8,
          averageOrderValue: 25.50,
          preferredProducts: ["Classic Corn", "Caramel Flavor"],
          visitFrequency: 12,
          lastVisit: new Date()
        },
        segmentation: {
          primarySegment: "LOYAL_CUSTOMER",
          loyaltyScore: 85,
          customerLifetimeValue: 1250,
          churnRisk: 15
        },
        personalizationScore: 92
      }

      const mockOffers: PersonalizedOffer[] = [
        {
          id: "OFFER001",
          customerId: selectedCustomer,
          offerType: "DISCOUNT",
          title: "VIP Exclusive Discount",
          description: "Enjoy 20% off your next purchase as our valued customer",
          value: 20,
          confidence: 95,
          predictedConversion: 78
        },
        {
          id: "OFFER002",
          customerId: selectedCustomer,
          offerType: "FREE_ITEM",
          title: "Free Caramel Flavor Upgrade",
          description: "Try our new caramel flavor with any purchase",
          value: 15,
          confidence: 88,
          predictedConversion: 65
        }
      ]

      const mockRecommendations: ProductRecommendation[] = [
        {
          productId: "CHOCO_CORN",
          productName: "Chocolate Corn Dessert",
          score: 95,
          reason: "Based on your preference for sweet flavors",
          confidence: 92,
          category: "Premium",
          priceRange: { min: 15, max: 20 }
        },
        {
          productId: "SEASONAL_SPECIAL",
          productName: "Seasonal Special Edition",
          score: 88,
          reason: "Limited edition based on your purchase patterns",
          confidence: 85,
          category: "Limited",
          priceRange: { min: 18, max: 25 }
        },
        {
          productId: "HEALTHY_OPTION",
          productName: "Low-Sugar Corn Dessert",
          score: 82,
          reason: "Matches your health-conscious preferences",
          confidence: 78,
          category: "Healthy",
          priceRange: { min: 16, max: 22 }
        }
      ]

      const mockPrices: PersonalizedPrice[] = [
        {
          productId: "CLASSIC_CORN",
          basePrice: 12.50,
          personalizedPrice: 11.25,
          discount: 10,
          reason: "Loyalty discount for valued customer",
          confidence: 95
        },
        {
          productId: "CARAMEL_FLAVOR",
          basePrice: 15.00,
          personalizedPrice: 13.50,
          discount: 10,
          reason: "Personalized pricing based on purchase history",
          confidence: 90
        }
      ]

      setCustomerProfile(mockProfile)
      setPersonalizedOffers(mockOffers)
      setProductRecommendations(mockRecommendations)
      setPersonalizedPrices(mockPrices)
    } catch (error) {
      console.error("Error loading customer data:", error)
    } finally {
      setLoading(false)
    }
  }

  const getSegmentColor = (segment: string) => {
    switch (segment) {
      case "VIP": return "bg-purple-100 text-purple-800"
      case "Premium": return "bg-blue-100 text-blue-800"
      case "Regular": return "bg-green-100 text-green-800"
      case "New": return "bg-yellow-100 text-yellow-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getOfferTypeColor = (type: string) => {
    switch (type) {
      case "DISCOUNT": return "bg-green-100 text-green-800"
      case "FREE_ITEM": return "bg-blue-100 text-blue-800"
      case "LOYALTY_POINTS": return "bg-purple-100 text-purple-800"
      case "EXPERIENCE": return "bg-orange-100 text-orange-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-green-600"
    if (score >= 70) return "text-blue-600"
    if (score >= 50) return "text-yellow-600"
    return "text-red-600"
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight flex items-center space-x-2">
              <User className="h-8 w-8 text-purple-600" />
              <span>Personalization Engine</span>
              <Badge className="bg-purple-100 text-purple-800">
                <Sparkles className="h-3 w-3 mr-1" />
                AI-Powered
              </Badge>
            </h1>
            <p className="text-muted-foreground">
              Hyper-personalized customer experiences and recommendations
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button onClick={loadCustomerData} disabled={loading}>
              <RefreshCw className={`mr-2 h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Button variant="outline">
              <BarChart3 className="mr-2 h-4 w-4" />
              Export Insights
            </Button>
          </div>
        </div>

        {/* Customer Selection */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="h-5 w-5" />
              <span>Customer Selection</span>
            </CardTitle>
            <CardDescription>
              Select a customer to view personalized insights and recommendations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {customers.map((customer) => (
                <div
                  key={customer.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    selectedCustomer === customer.id
                      ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20'
                      : 'hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`}
                  onClick={() => setSelectedCustomer(customer.id)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">{customer.name}</h4>
                    <Badge className={getSegmentColor(customer.segment)}>
                      {customer.segment}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{customer.email}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Customer Profile Overview */}
        {customerProfile && (
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Profile Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <User className="h-5 w-5" />
                  <span>Customer Profile</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600">
                      {customerProfile.personalizationScore}%
                    </div>
                    <p className="text-sm text-muted-foreground">Personalization Score</p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Segment</span>
                      <Badge className={getSegmentColor(customerProfile.segmentation.primarySegment)}>
                        {customerProfile.segmentation.primarySegment}
                      </Badge>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Loyalty Score</span>
                      <span className={`font-medium ${getScoreColor(customerProfile.segmentation.loyaltyScore)}`}>
                        {customerProfile.segmentation.loyaltyScore}/100
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Lifetime Value</span>
                      <span className="font-medium">${customerProfile.segmentation.customerLifetimeValue}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Churn Risk</span>
                      <span className={`font-medium ${getScoreColor(100 - customerProfile.segmentation.churnRisk)}`}>
                        {customerProfile.segmentation.churnRisk}%
                      </span>
                    </div>
                  </div>

                  <div className="pt-3 border-t">
                    <h4 className="text-sm font-medium mb-2">Preferences</h4>
                    <div className="flex flex-wrap gap-1">
                      {customerProfile.demographicData.preferences.map((pref, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {pref}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Personalized Offers */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Gift className="h-5 w-5" />
                  <span>Personalized Offers</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {personalizedOffers.map((offer) => (
                    <div key={offer.id} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium">{offer.title}</h4>
                        <Badge className={getOfferTypeColor(offer.offerType)}>
                          {offer.offerType}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        {offer.description}
                      </p>
                      <div className="grid gap-2 md:grid-cols-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Value</span>
                          <span className="font-medium">{offer.value}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Confidence</span>
                          <span className={`font-medium ${getScoreColor(offer.confidence)}`}>
                            {offer.confidence}%
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Conversion</span>
                          <span className={`font-medium ${getScoreColor(offer.predictedConversion)}`}>
                            {offer.predictedConversion}%
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Personalized Pricing */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Percent className="h-5 w-5" />
                  <span>Dynamic Pricing</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {personalizedPrices.map((price) => (
                    <div key={price.productId} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium">{price.productId.replace('_', ' ')}</h4>
                        <Badge variant="outline">
                          {price.discount}% OFF
                        </Badge>
                      </div>
                      <div className="grid gap-2 md:grid-cols-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Base Price</span>
                          <span className="line-through">${price.basePrice.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Your Price</span>
                          <span className="font-medium text-green-600">${price.personalizedPrice.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Confidence</span>
                          <span className={`font-medium ${getScoreColor(price.confidence)}`}>
                            {price.confidence}%
                          </span>
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        {price.reason}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Product Recommendations */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="h-5 w-5" />
              <span>Product Recommendations</span>
            </CardTitle>
            <CardDescription>
              AI-powered personalized product recommendations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              {productRecommendations.map((product) => (
                <div key={product.productId} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium">{product.productName}</h4>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-500" />
                      <span className="text-sm font-medium">{product.score}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Category</span>
                      <Badge variant="outline">{product.category}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Price Range</span>
                      <span>${product.priceRange.min} - ${product.priceRange.max}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Confidence</span>
                      <span className={`font-medium ${getScoreColor(product.confidence)}`}>
                        {product.confidence}%
                      </span>
                    </div>
                  </div>
                  
                  <div className="mt-3 pt-3 border-t">
                    <p className="text-xs text-muted-foreground">
                      {product.reason}
                    </p>
                  </div>
                  
                  <Button className="w-full mt-3" size="sm">
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Add to Cart
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Personalization Metrics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart3 className="h-5 w-5" />
              <span>Personalization Performance</span>
            </CardTitle>
            <CardDescription>
              Metrics and insights on personalization effectiveness
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-purple-600">94%</div>
                <p className="text-sm text-muted-foreground">Offer Acceptance Rate</p>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div className="bg-purple-600 h-2 rounded-full" style={{ width: "94%" }}></div>
                </div>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-green-600">32%</div>
                <p className="text-sm text-muted-foreground">Revenue Increase</p>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div className="bg-green-600 h-2 rounded-full" style={{ width: "32%" }}></div>
                </div>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-blue-600">78%</div>
                <p className="text-sm text-muted-foreground">Recommendation CTR</p>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: "78%" }}></div>
                </div>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-orange-600">45%</div>
                <p className="text-sm text-muted-foreground">Customer Retention</p>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div className="bg-orange-600 h-2 rounded-full" style={{ width: "45%" }}></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}