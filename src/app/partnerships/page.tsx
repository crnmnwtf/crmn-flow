"use client"

import { MainLayout } from "@/components/layout/MainLayout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { 
  Handshake, 
  Building, 
  Users, 
  TrendingUp, 
  Plus,
  Search,
  Filter,
  Mail,
  Phone,
  Calendar,
  Globe,
  Award
} from "lucide-react"
import { useState } from "react"

export default function PartnershipsDashboard() {
  const [searchTerm, setSearchTerm] = useState("")

  const partnerships = [
    {
      id: 1,
      name: "Malaysian Red Crescent",
      type: "NGO",
      description: "Community outreach and disaster relief partnership",
      contactName: "Dr. Aisha Rahman",
      contactEmail: "aisha@redcrescent.org.my",
      contactPhone: "+60 3-4257 8800",
      status: "ACTIVE",
      startDate: "2024-01-15",
      endDate: "2025-01-14",
      terms: {
        scope: "Community events, emergency response",
        benefits: "Brand visibility, community trust",
        responsibilities: "Logistics support, volunteer coordination"
      }
    },
    {
      id: 2,
      name: "Ministry of Entrepreneur Development",
      type: "GOVERNMENT",
      description: "Support for social enterprise programs",
      contactName: "Encik Mohd Razif",
      contactEmail: "mohd.razif@med.gov.my",
      contactPhone: "+60 3-8882 5000",
      status: "NEGOTIATING",
      startDate: null,
      endDate: null,
      terms: {
        scope: "Funding support, policy advocacy",
        benefits: "Government grants, policy support",
        responsibilities: "Program reporting, compliance"
      }
    },
    {
      id: 3,
      name: "F&N Beverages",
      type: "CORPORATE",
      description: "Supply chain and distribution partnership",
      contactName: "Ms. Jennifer Lim",
      contactEmail: "jennifer.lim@fn.com.my",
      contactPhone: "+60 3-7957 3888",
      status: "ACTIVE",
      startDate: "2024-02-01",
      endDate: "2026-01-31",
      terms: {
        scope: "Raw material supply, co-branding",
        benefits: "Supply chain stability, brand association",
        responsibilities: "Quality standards, marketing collaboration"
      }
    },
    {
      id: 4,
      name: "Local Farmers Cooperative",
      type: "SUPPLIER",
      description: "Direct sourcing of corn and ingredients",
      contactName: "Pak Hassan",
      contactEmail: "hassan@farmerscoop.org",
      contactPhone: "+60 12-345 6789",
      status: "PROSPECT",
      startDate: null,
      endDate: null,
      terms: {
        scope: "Ingredient supply, sustainable farming",
        benefits: "Fresh ingredients, sustainability story",
        responsibilities: "Fair pricing, quality assurance"
      }
    }
  ]

  const metrics = [
    {
      title: "Total Partners",
      value: "24",
      description: "+3 this quarter",
      icon: Handshake,
      trend: "up"
    },
    {
      title: "Active Partnerships",
      value: "18",
      description: "Currently active",
      icon: TrendingUp,
      trend: "up"
    },
    {
      title: "Partnership Value",
      value: "$1.2M",
      description: "Total partnership value",
      icon: Award,
      trend: "up"
    },
    {
      title: "Success Rate",
      value: "75%",
      description: "Partnership conversion rate",
      icon: Users,
      trend: "stable"
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "ACTIVE":
        return "bg-green-100 text-green-800"
      case "NEGOTIATING":
        return "bg-blue-100 text-blue-800"
      case "PROSPECT":
        return "bg-yellow-100 text-yellow-800"
      case "CONTACTED":
        return "bg-purple-100 text-purple-800"
      case "INACTIVE":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "NGO":
        return "bg-blue-100 text-blue-800"
      case "GOVERNMENT":
        return "bg-green-100 text-green-800"
      case "CORPORATE":
        return "bg-purple-100 text-purple-800"
      case "SUPPLIER":
        return "bg-orange-100 text-orange-800"
      case "DISTRIBUTOR":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const filteredPartnerships = partnerships.filter(partnership =>
    partnership.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    partnership.contactName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    partnership.type.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Partnership Management</h1>
            <p className="text-muted-foreground">
              Manage strategic partnerships and collaborations
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Partner
            </Button>
          </div>
        </div>

        {/* Metrics */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => (
            <Card key={metric.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {metric.title}
                </CardTitle>
                <metric.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{metric.value}</div>
                <p className="text-xs text-muted-foreground">
                  {metric.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Partnerships */}
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <CardTitle>Strategic Partners</CardTitle>
                <CardDescription>
                  Manage and track partnership relationships
                </CardDescription>
              </div>
              <div className="flex items-center space-x-2">
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search partners..."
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
              {filteredPartnerships.map((partnership) => (
                <div key={partnership.id} className="flex items-start justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="font-medium">{partnership.name}</h3>
                      <Badge className={getTypeColor(partnership.type)}>
                        {partnership.type}
                      </Badge>
                      <Badge className={getStatusColor(partnership.status)}>
                        {partnership.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      {partnership.description}
                    </p>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                      <div className="flex items-center space-x-1">
                        <Users className="h-3 w-3" />
                        <span>Contact: {partnership.contactName}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Mail className="h-3 w-3" />
                        <span>{partnership.contactEmail}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Phone className="h-3 w-3" />
                        <span>{partnership.contactPhone}</span>
                      </div>
                    </div>
                    {partnership.startDate && (
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-3 w-3" />
                          <span>Duration: {partnership.startDate} - {partnership.endDate}</span>
                        </div>
                      </div>
                    )}
                    {partnership.terms && (
                      <div className="mt-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <h5 className="text-sm font-medium mb-2">Partnership Terms:</h5>
                        <div className="grid gap-2 text-xs text-muted-foreground">
                          <div>
                            <span className="font-medium">Scope:</span> {partnership.terms.scope}
                          </div>
                          <div>
                            <span className="font-medium">Benefits:</span> {partnership.terms.benefits}
                          </div>
                          <div>
                            <span className="font-medium">Responsibilities:</span> {partnership.terms.responsibilities}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center space-x-2 ml-4">
                    <Button variant="outline" size="sm">
                      Edit
                    </Button>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Partnership Types */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
          {[
            { type: "NGO", count: 8, color: "bg-blue-500", icon: Users },
            { type: "GOVERNMENT", count: 4, color: "bg-green-500", icon: Building },
            { type: "CORPORATE", count: 6, color: "bg-purple-500", icon: Building },
            { type: "SUPPLIER", count: 4, color: "bg-orange-500", icon: Globe },
            { type: "DISTRIBUTOR", count: 2, color: "bg-red-500", icon: Globe }
          ].map((item, index) => (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{item.type}</CardTitle>
                <item.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{item.count}</div>
                <div className="mt-2">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className={`${item.color} h-2 rounded-full`} style={{ width: `${(item.count / 24) * 100}%` }}></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Partnership Pipeline */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Partnership Pipeline</CardTitle>
              <CardDescription>
                Current status of partnership development
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Prospects</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div className="bg-yellow-600 h-2 rounded-full" style={{ width: "30%" }}></div>
                    </div>
                    <span className="text-sm font-medium">6</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Contacted</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-600 h-2 rounded-full" style={{ width: "20%" }}></div>
                    </div>
                    <span className="text-sm font-medium">4</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Negotiating</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: "25%" }}></div>
                    </div>
                    <span className="text-sm font-medium">5</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Active</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{ width: "75%" }}></div>
                    </div>
                    <span className="text-sm font-medium">18</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Partnership Value</CardTitle>
              <CardDescription>
                Financial and strategic value breakdown
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Financial Value</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{ width: "80%" }}></div>
                    </div>
                    <span className="text-sm font-medium">$800K</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Strategic Value</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: "60%" }}></div>
                    </div>
                    <span className="text-sm font-medium">High</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Social Impact</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-600 h-2 rounded-full" style={{ width: "90%" }}></div>
                    </div>
                    <span className="text-sm font-medium">Very High</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Brand Value</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div className="bg-yellow-600 h-2 rounded-full" style={{ width: "70%" }}></div>
                    </div>
                    <span className="text-sm font-medium">High</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activities */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Partnership Activities</CardTitle>
            <CardDescription>
              Latest updates in partnership management
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-3 border rounded-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">New partnership signed with F&N Beverages</p>
                  <p className="text-xs text-muted-foreground">2 days ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 p-3 border rounded-lg">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Meeting with Ministry of Entrepreneur Development scheduled</p>
                  <p className="text-xs text-muted-foreground">3 days ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 p-3 border rounded-lg">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Local Farmers Cooperative contacted</p>
                  <p className="text-xs text-muted-foreground">1 week ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 p-3 border rounded-lg">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Partnership review with Malaysian Red Crescent completed</p>
                  <p className="text-xs text-muted-foreground">2 weeks ago</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}