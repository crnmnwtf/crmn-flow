"use client"

import { MainLayout } from "@/components/layout/MainLayout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { 
  Truck, 
  MapPin, 
  Route, 
  Package, 
  TrendingUp,
  Plus,
  Search,
  Filter,
  Navigation,
  Clock,
  Users
} from "lucide-react"
import { useState } from "react"

export default function MobileDistributionDashboard() {
  const [searchTerm, setSearchTerm] = useState("")

  const mobileUnits = [
    {
      id: 1,
      name: "CRN-001",
      location: { lat: 3.1390, lng: 101.6869, address: "Kuala Lumpur City Center" },
      status: "ACTIVE",
      capacity: 100,
      currentLoad: 75,
      operator: "Ahmad Hassan",
      lastUpdate: "2024-03-10 14:30"
    },
    {
      id: 2,
      name: "CRN-002",
      location: { lat: 3.0733, lng: 101.6072, address: "Petaling Jaya" },
      status: "ACTIVE",
      capacity: 100,
      currentLoad: 45,
      operator: "Siti Aminah",
      lastUpdate: "2024-03-10 14:15"
    },
    {
      id: 3,
      name: "CRN-003",
      location: { lat: 5.4141, lng: 100.3288, address: "George Town" },
      status: "MAINTENANCE",
      capacity: 100,
      currentLoad: 0,
      operator: "Raj Kumar",
      lastUpdate: "2024-03-10 10:00"
    },
    {
      id: 4,
      name: "CRN-004",
      location: { lat: 1.4927, lng: 103.7414, address: "Johor Bahru" },
      status: "ACTIVE",
      capacity: 100,
      currentLoad: 60,
      operator: "Lim Mei Lin",
      lastUpdate: "2024-03-10 14:45"
    }
  ]

  const routes = [
    {
      id: 1,
      unitId: 1,
      unitName: "CRN-001",
      name: "KLCC Route",
      waypoints: [
        "Kuala Lumpur City Center",
        "Bukit Bintang",
        "Cheras",
        "Ampang"
      ],
      schedule: "09:00 - 18:00",
      isActive: true,
      estimatedSales: 150
    },
    {
      id: 2,
      unitId: 2,
      unitName: "CRN-002",
      name: "PJ Route",
      waypoints: [
        "Petaling Jaya",
        "Subang Jaya",
        "Shah Alam",
        "Klang"
      ],
      schedule: "10:00 - 19:00",
      isActive: true,
      estimatedSales: 120
    },
    {
      id: 3,
      unitId: 4,
      unitName: "CRN-004",
      name: "JB Route",
      waypoints: [
        "Johor Bahru City",
        "Tebrau",
        "Permas Jaya",
        "Skudai"
      ],
      schedule: "08:00 - 17:00",
      isActive: true,
      estimatedSales: 100
    }
  ]

  const metrics = [
    {
      title: "Active Units",
      value: "3",
      description: "Currently operational",
      icon: Truck,
      trend: "stable"
    },
    {
      title: "Total Routes",
      value: "8",
      description: "Active delivery routes",
      icon: Route,
      trend: "up"
    },
    {
      title: "Daily Sales",
      value: "370",
      description: "Units sold today",
      icon: Package,
      trend: "up"
    },
    {
      title: "Coverage",
      value: "85%",
      description: "Target area coverage",
      icon: MapPin,
      trend: "up"
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "ACTIVE":
        return "bg-green-100 text-green-800"
      case "MAINTENANCE":
        return "bg-yellow-100 text-yellow-800"
      case "INACTIVE":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const filteredUnits = mobileUnits.filter(unit =>
    unit.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    unit.operator.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Mobile Distribution</h1>
            <p className="text-muted-foreground">
              Track mobile units and manage delivery routes
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Unit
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

        {/* Map and Units */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Map */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Live Tracking</CardTitle>
              <CardDescription>
                Real-time location of mobile units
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

          {/* Units List */}
          <Card>
            <CardHeader>
              <CardTitle>Mobile Units</CardTitle>
              <CardDescription>
                Current status of all units
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mobileUnits.map((unit) => (
                  <div key={unit.id} className="p-3 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">{unit.name}</h4>
                      <Badge className={getStatusColor(unit.status)}>
                        {unit.status}
                      </Badge>
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="flex items-center space-x-1">
                        <Users className="h-3 w-3" />
                        <span>Operator: {unit.operator}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-3 w-3" />
                        <span className="truncate">{unit.location.address}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">
                          Load: {unit.currentLoad}/{unit.capacity}
                        </span>
                        <div className="w-16 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full" 
                            style={{ width: `${(unit.currentLoad / unit.capacity) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Routes */}
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <CardTitle>Delivery Routes</CardTitle>
                <CardDescription>
                  Manage and optimize delivery routes
                </CardDescription>
              </div>
              <div className="flex items-center space-x-2">
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search routes..."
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
              {routes.map((route) => (
                <div key={route.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="font-medium">{route.name}</h3>
                      <Badge variant={route.isActive ? "default" : "secondary"}>
                        {route.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      Unit: {route.unitName}
                    </p>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-3 w-3" />
                        <span>{route.schedule}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Package className="h-3 w-3" />
                        <span>Est. Sales: {route.estimatedSales}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-muted-foreground">Waypoints:</span>
                      <div className="flex flex-wrap gap-1">
                        {route.waypoints.map((waypoint, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {waypoint}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Navigation className="h-4 w-4 mr-1" />
                      Track
                    </Button>
                    <Button variant="outline" size="sm">
                      Edit
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Performance Analytics */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Route Performance</CardTitle>
              <CardDescription>
                Efficiency metrics for each route
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Average Delivery Time</span>
                  <span className="font-medium">45 min</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Route Completion Rate</span>
                  <span className="font-medium">92%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Customer Satisfaction</span>
                  <span className="font-medium">4.8/5</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Fuel Efficiency</span>
                  <span className="font-medium">12 km/L</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Inventory Status</CardTitle>
              <CardDescription>
                Current stock levels across units
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Classic Corn Dessert</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{ width: "80%" }}></div>
                    </div>
                    <span className="text-sm font-medium">240</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Caramel Flavor</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div className="bg-yellow-600 h-2 rounded-full" style={{ width: "45%" }}></div>
                    </div>
                    <span className="text-sm font-medium">135</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Chocolate Flavor</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: "60%" }}></div>
                    </div>
                    <span className="text-sm font-medium">180</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Special Edition</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div className="bg-red-600 h-2 rounded-full" style={{ width: "25%" }}></div>
                    </div>
                    <span className="text-sm font-medium">75</span>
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