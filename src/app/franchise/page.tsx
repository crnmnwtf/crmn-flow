"use client"

import { MainLayout } from "@/components/layout/MainLayout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { 
  Store, 
  MapPin, 
  DollarSign, 
  TrendingUp, 
  Users,
  Plus,
  Search,
  Filter,
  Mail,
  Phone,
  Calendar,
  Award
} from "lucide-react"
import { useState } from "react"

export default function FranchiseDashboard() {
  const [searchTerm, setSearchTerm] = useState("")

  const franchises = [
    {
      id: 1,
      name: "CRNMN KLCC",
      ownerName: "Ahmad Hassan",
      email: "ahmad@crnmn-klcc.com",
      phone: "+60 12-345 6789",
      address: "Kuala Lumpur City Center, KL",
      location: { lat: 3.1390, lng: 101.6869 },
      status: "ACTIVE",
      startDate: "2024-01-15",
      investment: 50000,
      monthlyRevenue: 15000
    },
    {
      id: 2,
      name: "CRNMN Mid Valley",
      ownerName: "Siti Aminah",
      email: "siti@crnmn-mv.com",
      phone: "+60 11-234 5678",
      address: "Mid Valley Megamall, KL",
      location: { lat: 3.1181, lng: 101.6762 },
      status: "ACTIVE",
      startDate: "2024-02-01",
      investment: 45000,
      monthlyRevenue: 12000
    },
    {
      id: 3,
      name: "CRNMN Penang",
      ownerName: "Raj Kumar",
      email: "raj@crnmn-pg.com",
      phone: "+60 10-123 4567",
      address: "George Town, Penang",
      location: { lat: 5.4141, lng: 100.3288 },
      status: "APPROVED",
      startDate: null,
      investment: 40000,
      monthlyRevenue: 0
    },
    {
      id: 4,
      name: "CRNMN JB",
      ownerName: "Lim Mei Lin",
      email: "lim@crnmn-jb.com",
      phone: "+60 17-890 1234",
      address: "Johor Bahru, Johor",
      location: { lat: 1.4927, lng: 103.7414 },
      status: "APPLIED",
      startDate: null,
      investment: 0,
      monthlyRevenue: 0
    }
  ]

  const metrics = [
    {
      title: "Total Franchises",
      value: "8",
      description: "+2 this quarter",
      icon: Store,
      trend: "up"
    },
    {
      title: "Active Franchises",
      value: "6",
      description: "Currently operational",
      icon: TrendingUp,
      trend: "up"
    },
    {
      title: "Total Investment",
      value: "$320K",
      description: "Total franchise value",
      icon: DollarSign,
      trend: "up"
    },
    {
      title: "Monthly Revenue",
      value: "$85K",
      description: "From all franchises",
      icon: TrendingUp,
      trend: "up"
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "ACTIVE":
        return "bg-green-100 text-green-800"
      case "APPROVED":
        return "bg-blue-100 text-blue-800"
      case "APPLIED":
        return "bg-yellow-100 text-yellow-800"
      case "SUSPENDED":
        return "bg-red-100 text-red-800"
      case "TERMINATED":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const filteredFranchises = franchises.filter(franchise =>
    franchise.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    franchise.ownerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    franchise.address.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Franchise Management</h1>
            <p className="text-muted-foreground">
              Manage franchise applications and operations
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Application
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

        {/* Franchises */}
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <CardTitle>Franchise Locations</CardTitle>
                <CardDescription>
                  Manage and track franchise performance
                </CardDescription>
              </div>
              <div className="flex items-center space-x-2">
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search franchises..."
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
              {filteredFranchises.map((franchise) => (
                <div key={franchise.id} className="flex items-start justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="font-medium">{franchise.name}</h3>
                      <Badge className={getStatusColor(franchise.status)}>
                        {franchise.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      Owner: {franchise.ownerName}
                    </p>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                      <div className="flex items-center space-x-1">
                        <Mail className="h-3 w-3" />
                        <span>{franchise.email}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Phone className="h-3 w-3" />
                        <span>{franchise.phone}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1 text-sm text-muted-foreground mb-2">
                      <MapPin className="h-3 w-3" />
                      <span>{franchise.address}</span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm">
                      {franchise.startDate && (
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-3 w-3" />
                          <span>Started: {franchise.startDate}</span>
                        </div>
                      )}
                      {franchise.investment > 0 && (
                        <div className="flex items-center space-x-1">
                          <DollarSign className="h-3 w-3" />
                          <span>Investment: ${franchise.investment.toLocaleString()}</span>
                        </div>
                      )}
                      {franchise.monthlyRevenue > 0 && (
                        <div className="flex items-center space-x-1">
                          <TrendingUp className="h-3 w-3" />
                          <span>Revenue: ${franchise.monthlyRevenue.toLocaleString()}/mo</span>
                        </div>
                      )}
                    </div>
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

        {/* Map and Performance */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Map */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Franchise Locations</CardTitle>
              <CardDescription>
                Geographic distribution of franchises
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[400px] bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-500">Interactive map will be displayed here</p>
                  <p className="text-sm text-gray-400">Integration with Google Maps API</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Top Performers */}
          <Card>
            <CardHeader>
              <CardTitle>Top Performers</CardTitle>
              <CardDescription>
                Best performing franchises
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                    <Award className="h-4 w-4 text-yellow-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">CRNMN KLCC</p>
                    <p className="text-xs text-muted-foreground">$15,000/mo</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium">2</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">CRNMN Mid Valley</p>
                    <p className="text-xs text-muted-foreground">$12,000/mo</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium">3</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">CRNMN Sunway</p>
                    <p className="text-xs text-muted-foreground">$10,000/mo</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium">4</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">CRNMN One Utama</p>
                    <p className="text-xs text-muted-foreground">$9,500/mo</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Franchise Package */}
        <Card>
          <CardHeader>
            <CardTitle>Franchise Package</CardTitle>
            <CardDescription>
              What's included in our franchise offering
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-3">
              <div className="space-y-3">
                <h4 className="font-medium">Initial Investment</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Franchise Fee: $20,000</li>
                  <li>• Equipment: $15,000</li>
                  <li>• Initial Inventory: $5,000</li>
                  <li>• Training: $3,000</li>
                  <li>• Marketing: $2,000</li>
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="font-medium">What You Get</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Brand Rights & Usage</li>
                  <li>• Complete Training Program</li>
                  <li>• Operations Manual</li>
                  <li>• Marketing Materials</li>
                  <li>• Ongoing Support</li>
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="font-medium">Support & Benefits</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• 24/7 Support Hotline</li>
                  <li>• Regular Training Updates</li>
                  <li>• National Marketing</li>
                  <li>• Supply Chain Access</li>
                  <li>• Community Network</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Application Pipeline */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Application Pipeline</CardTitle>
              <CardDescription>
                Current status of franchise applications
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Applied</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div className="bg-yellow-600 h-2 rounded-full" style={{ width: "25%" }}></div>
                    </div>
                    <span className="text-sm font-medium">2</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Under Review</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: "15%" }}></div>
                    </div>
                    <span className="text-sm font-medium">1</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Approved</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{ width: "35%" }}></div>
                    </div>
                    <span className="text-sm font-medium">3</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Active</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-600 h-2 rounded-full" style={{ width: "75%" }}></div>
                    </div>
                    <span className="text-sm font-medium">6</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Revenue Distribution</CardTitle>
              <CardDescription>
                Revenue breakdown by franchise
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">CRNMN KLCC</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: "90%" }}></div>
                    </div>
                    <span className="text-sm font-medium">18%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">CRNMN Mid Valley</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{ width: "75%" }}></div>
                    </div>
                    <span className="text-sm font-medium">14%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">CRNMN Sunway</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div className="bg-yellow-600 h-2 rounded-full" style={{ width: "60%" }}></div>
                    </div>
                    <span className="text-sm font-medium">12%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Others</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-600 h-2 rounded-full" style={{ width: "45%" }}></div>
                    </div>
                    <span className="text-sm font-medium">56%</span>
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