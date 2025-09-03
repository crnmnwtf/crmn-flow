"use client"

import { MainLayout } from "@/components/layout/MainLayout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { 
  Calendar, 
  Users, 
  MapPin, 
  TrendingUp, 
  Plus,
  Search,
  Filter,
  MessageCircle,
  Heart,
  Share2,
  Trophy,
  Gift,
  Star
} from "lucide-react"
import { useState } from "react"

export default function CommunityDashboard() {
  const [searchTerm, setSearchTerm] = useState("")

  const events = [
    {
      id: 1,
      title: "CRNMN Community Festival",
      description: "Annual celebration with food, music, and community activities",
      location: "Central Park, Kuala Lumpur",
      eventDate: "2024-03-15",
      attendees: 500,
      status: "SCHEDULED",
      organizer: "Community Team"
    },
    {
      id: 2,
      title: "Corn Dessert Making Workshop",
      description: "Learn to make traditional and modern corn desserts",
      location: "Community Center, Petaling Jaya",
      eventDate: "2024-03-20",
      attendees: 30,
      status: "SCHEDULED",
      organizer: "Chef Aminah"
    },
    {
      id: 3,
      title: "Business Networking Session",
      description: "Networking event for local entrepreneurs",
      location: "Business Hub, Selangor",
      eventDate: "2024-02-28",
      attendees: 45,
      status: "COMPLETED",
      organizer: "Business Development Team"
    },
    {
      id: 4,
      title: "Charity Drive 2024",
      description: "Fundraising event for local schools",
      location: "Multiple Locations",
      eventDate: "2024-04-01",
      attendees: 0,
      status: "PLANNING",
      organizer: "CRNMN Foundation"
    }
  ]

  const loyaltyProgram = {
    members: 2500,
    activeMembers: 1800,
    rewardsClaimed: 450,
    pointsDistributed: 12500
  }

  const socialMedia = {
    followers: 15000,
    engagement: 8.5,
    posts: 320,
    userGeneratedContent: 85
  }

  const metrics = [
    {
      title: "Community Members",
      value: "2,500",
      description: "+200 this month",
      icon: Users,
      trend: "up"
    },
    {
      title: "Events This Month",
      value: "8",
      description: "Community activities",
      icon: Calendar,
      trend: "up"
    },
    {
      title: "Social Engagement",
      value: "8.5%",
      description: "Average engagement rate",
      icon: TrendingUp,
      trend: "up"
    },
    {
      title: "Active Programs",
      value: "5",
      description: "Community initiatives",
      icon: Heart,
      trend: "stable"
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "PLANNING":
        return "bg-yellow-100 text-yellow-800"
      case "SCHEDULED":
        return "bg-blue-100 text-blue-800"
      case "ONGOING":
        return "bg-green-100 text-green-800"
      case "COMPLETED":
        return "bg-gray-100 text-gray-800"
      case "CANCELLED":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const filteredEvents = events.filter(event =>
    event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.location.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Community Building</h1>
            <p className="text-muted-foreground">
              Manage community events and engagement programs
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Create Event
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

        {/* Events */}
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <CardTitle>Community Events</CardTitle>
                <CardDescription>
                  Manage and track community events
                </CardDescription>
              </div>
              <div className="flex items-center space-x-2">
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search events..."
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
              {filteredEvents.map((event) => (
                <div key={event.id} className="flex items-start justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="font-medium">{event.title}</h3>
                      <Badge className={getStatusColor(event.status)}>
                        {event.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      {event.description}
                    </p>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-3 w-3" />
                        <span>{event.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-3 w-3" />
                        <span>{event.eventDate}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="h-3 w-3" />
                        <span>{event.attendees} attendees</span>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Organizer: {event.organizer}
                    </p>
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

        {/* Loyalty Program & Social Media */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Loyalty Program */}
          <Card>
            <CardHeader>
              <CardTitle>Loyalty Program</CardTitle>
              <CardDescription>
                Customer loyalty and rewards program
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Total Members</span>
                      <span className="font-medium">{loyaltyProgram.members.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Active Members</span>
                      <span className="font-medium text-green-600">{loyaltyProgram.activeMembers.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Rewards Claimed</span>
                      <span className="font-medium">{loyaltyProgram.rewardsClaimed}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Points Distributed</span>
                      <span className="font-medium">{loyaltyProgram.pointsDistributed.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <h4 className="font-medium">Popular Rewards</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2">
                        <Gift className="h-4 w-4" />
                        <span>Free Corn Dessert</span>
                      </div>
                      <span className="text-muted-foreground">150 pts</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2">
                        <Gift className="h-4 w-4" />
                        <span>CRNMN Merchandise</span>
                      </div>
                      <span className="text-muted-foreground">300 pts</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2">
                        <Gift className="h-4 w-4" />
                        <span>Exclusive Event Access</span>
                      </div>
                      <span className="text-muted-foreground">500 pts</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Social Media */}
          <Card>
            <CardHeader>
              <CardTitle>Social Media Engagement</CardTitle>
              <CardDescription>
                Social media metrics and user-generated content
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Followers</span>
                      <span className="font-medium">{socialMedia.followers.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Engagement Rate</span>
                      <span className="font-medium text-green-600">{socialMedia.engagement}%</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Total Posts</span>
                      <span className="font-medium">{socialMedia.posts}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">User Content</span>
                      <span className="font-medium">{socialMedia.userGeneratedContent}</span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <h4 className="font-medium">Top Performing Content</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2">
                        <Heart className="h-4 w-4 text-red-500" />
                        <span>Customer Stories</span>
                      </div>
                      <span className="text-muted-foreground">2.5K likes</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2">
                        <Share2 className="h-4 w-4 text-blue-500" />
                        <span>Recipe Tutorials</span>
                      </div>
                      <span className="text-muted-foreground">1.8K shares</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2">
                        <MessageCircle className="h-4 w-4 text-green-500" />
                        <span>Event Highlights</span>
                      </div>
                      <span className="text-muted-foreground">950 comments</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Community Programs */}
        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Trophy className="h-5 w-5" />
                <span>Ambassador Program</span>
              </CardTitle>
              <CardDescription>
                Brand ambassadors and advocates
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>Active Ambassadors</span>
                  <span className="font-medium">25</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Monthly Reach</span>
                  <span className="font-medium">50K</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Conversion Rate</span>
                  <span className="font-medium">12%</span>
                </div>
                <Button variant="outline" size="sm" className="w-full">
                  Manage Program
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Star className="h-5 w-5" />
                <span>Review System</span>
              </CardTitle>
              <CardDescription>
                Customer reviews and ratings
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>Total Reviews</span>
                  <span className="font-medium">1,250</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Average Rating</span>
                  <span className="font-medium">4.8/5</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Response Rate</span>
                  <span className="font-medium">98%</span>
                </div>
                <Button variant="outline" size="sm" className="w-full">
                  View Reviews
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="h-5 w-5" />
                <span>Community Forum</span>
              </CardTitle>
              <CardDescription>
                Online community discussions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>Active Members</span>
                  <span className="font-medium">450</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Daily Posts</span>
                  <span className="font-medium">25</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Engagement</span>
                  <span className="font-medium">High</span>
                </div>
                <Button variant="outline" size="sm" className="w-full">
                  Visit Forum
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activities */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Community Activities</CardTitle>
            <CardDescription>
              Latest community engagement and interactions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-3 border rounded-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">New community milestone: 2,500 members reached!</p>
                  <p className="text-xs text-muted-foreground">2 hours ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 p-3 border rounded-lg">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Corn Dessert Workshop fully booked with 30 participants</p>
                  <p className="text-xs text-muted-foreground">1 day ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 p-3 border rounded-lg">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">User-generated content campaign reached 85 submissions</p>
                  <p className="text-xs text-muted-foreground">3 days ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 p-3 border rounded-lg">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Business Networking Session successfully completed</p>
                  <p className="text-xs text-muted-foreground">1 week ago</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}