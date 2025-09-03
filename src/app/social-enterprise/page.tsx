"use client"

import { MainLayout } from "@/components/layout/MainLayout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { 
  Users, 
  UserCheck, 
  Calendar, 
  TrendingUp, 
  Plus,
  Search,
  Filter,
  Mail,
  Phone,
  MapPin,
  Award
} from "lucide-react"
import { useState } from "react"

export default function SocialEnterpriseDashboard() {
  const [searchTerm, setSearchTerm] = useState("")

  const participants = [
    {
      id: 1,
      name: "Ahmad Hassan",
      email: "ahmad.h@email.com",
      phone: "+60 12-345 6789",
      address: "Kuala Lumpur, Malaysia",
      programType: "Empowerment Program",
      status: "ACTIVE",
      startDate: "2024-01-15",
      notes: "Excellent progress in business skills training"
    },
    {
      id: 2,
      name: "Siti Aminah",
      email: "siti.aminah@email.com",
      phone: "+60 11-234 5678",
      address: "Selangor, Malaysia",
      programType: "Skills Training",
      status: "APPROVED",
      startDate: "2024-02-01",
      notes: "Waiting for program start date"
    },
    {
      id: 3,
      name: "Raj Kumar",
      email: "raj.kumar@email.com",
      phone: "+60 10-123 4567",
      address: "Penang, Malaysia",
      programType: "Empowerment Program",
      status: "GRADUATED",
      startDate: "2023-10-01",
      endDate: "2024-01-31",
      notes: "Successfully completed program, now running own business"
    },
    {
      id: 4,
      name: "Lim Mei Lin",
      email: "lim.meilin@email.com",
      phone: "+60 17-890 1234",
      address: "Johor, Malaysia",
      programType: "Skills Training",
      status: "APPLIED",
      startDate: null,
      notes: "Application under review"
    }
  ]

  const programs = [
    {
      name: "Empowerment Program",
      description: "Comprehensive business training and mentorship",
      participants: 25,
      active: 18,
      graduated: 12,
      duration: "3 months"
    },
    {
      name: "Skills Training",
      description: "Technical skills for corn dessert production",
      participants: 30,
      active: 22,
      graduated: 8,
      duration: "6 weeks"
    },
    {
      name: "Leadership Development",
      description: "Building community leaders",
      participants: 15,
      active: 10,
      graduated: 5,
      duration: "2 months"
    }
  ]

  const metrics = [
    {
      title: "Total Participants",
      value: "70",
      description: "+10 this month",
      icon: Users,
      trend: "up"
    },
    {
      title: "Active Participants",
      value: "50",
      description: "Currently in programs",
      icon: UserCheck,
      trend: "stable"
    },
    {
      title: "Graduates",
      value: "25",
      description: "Program completions",
      icon: Award,
      trend: "up"
    },
    {
      title: "Success Rate",
      value: "85%",
      description: "Program completion rate",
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
      case "GRADUATED":
        return "bg-purple-100 text-purple-800"
      case "APPLIED":
        return "bg-yellow-100 text-yellow-800"
      case "INACTIVE":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const filteredParticipants = participants.filter(participant =>
    participant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    participant.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    participant.programType.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Social Enterprise Management</h1>
            <p className="text-muted-foreground">
              Manage empowerment programs and track participant progress
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Participant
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

        {/* Programs Overview */}
        <div className="grid gap-6 md:grid-cols-3">
          {programs.map((program, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="text-lg">{program.name}</CardTitle>
                <CardDescription>{program.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>Total Participants</span>
                    <span className="font-medium">{program.participants}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Active</span>
                    <span className="font-medium text-green-600">{program.active}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Graduated</span>
                    <span className="font-medium text-purple-600">{program.graduated}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Duration</span>
                    <span className="font-medium">{program.duration}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Participants */}
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <CardTitle>Program Participants</CardTitle>
                <CardDescription>
                  Manage and track participant progress
                </CardDescription>
              </div>
              <div className="flex items-center space-x-2">
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search participants..."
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
              {filteredParticipants.map((participant) => (
                <div key={participant.id} className="flex items-start justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="font-medium">{participant.name}</h3>
                      <Badge className={getStatusColor(participant.status)}>
                        {participant.status}
                      </Badge>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                      <div className="flex items-center space-x-1">
                        <Mail className="h-3 w-3" />
                        <span>{participant.email}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Phone className="h-3 w-3" />
                        <span>{participant.phone}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-3 w-3" />
                        <span>{participant.address}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 text-sm">
                      <span className="font-medium">Program: {participant.programType}</span>
                      {participant.startDate && (
                        <span className="text-muted-foreground">
                          Started: {participant.startDate}
                        </span>
                      )}
                      {participant.endDate && (
                        <span className="text-muted-foreground">
                          Completed: {participant.endDate}
                        </span>
                      )}
                    </div>
                    {participant.notes && (
                      <p className="text-sm text-muted-foreground mt-2">
                        Notes: {participant.notes}
                      </p>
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

        {/* Impact Statistics */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Program Impact</CardTitle>
              <CardDescription>
                Social impact metrics
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Jobs Created</span>
                  <span className="font-medium">35</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Average Income Increase</span>
                  <span className="font-medium">+45%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Businesses Started</span>
                  <span className="font-medium">12</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Community Projects</span>
                  <span className="font-medium">8</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Upcoming Activities</CardTitle>
              <CardDescription>
                Scheduled program activities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">New Batch Orientation</p>
                    <p className="text-xs text-muted-foreground">March 15, 2024</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Business Skills Workshop</p>
                    <p className="text-xs text-muted-foreground">March 22, 2024</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Graduation Ceremony</p>
                    <p className="text-xs text-muted-foreground">April 5, 2024</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Mentorship Session</p>
                    <p className="text-xs text-muted-foreground">April 12, 2024</p>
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