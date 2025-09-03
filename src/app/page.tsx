"use client"

import { useState, useEffect } from 'react';
import { MainLayout } from "@/components/layout/MainLayout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  TrendingUp, 
  Users, 
  Truck, 
  Store, 
  DollarSign, 
  Calendar,
  BarChart3,
  Plus,
  Bell,
  Wifi,
  WifiOff
} from "lucide-react"
import { Loading } from "@/components/ui/loading"
import ErrorBoundary from "@/components/ui/error-boundary"
import { useApi } from '@/hooks/useApi'

// Define types for our data
interface StatCard {
  title: string;
  value: string;
  description: string;
  icon: React.ComponentType<any>;
  trend: 'up' | 'down';
}

interface Activity {
  title: string;
  description: string;
  time: string;
  type: string;
}

interface Event {
  title: string;
  date: string;
  location: string;
  attendees: number;
}

export default function Dashboard() {
  const [isOnline, setIsOnline] = useState(true);
  const [unreadNotifications, setUnreadNotifications] = useState(0);
  
  // Fetch dashboard data
  const { data, loading, error, refetch } = useApi<{
    stats: StatCard[];
    recentActivities: Activity[];
    upcomingEvents: Event[];
  }>('/api/dashboard');

  // Simulate online/offline status
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Mock data for initial render
  const mockStats = [
    {
      title: "Total Revenue",
      value: "$45,231.89",
      description: "+20.1% from last month",
      icon: DollarSign,
      trend: "up"
    },
    {
      title: "Active Mobile Units",
      value: "12",
      description: "+2 from last week",
      icon: Truck,
      trend: "up"
    },
    {
      title: "Active Franchises",
      value: "8",
      description: "+1 from last month",
      icon: Store,
      trend: "up"
    },
    {
      title: "Program Participants",
      value: "45",
      description: "+5 new this week",
      icon: Users,
      trend: "up"
    }
  ]

  const mockActivities = [
    {
      title: "New campaign created",
      description: "Summer Promotion 2024",
      time: "2 hours ago",
      type: "marketing"
    },
    {
      title: "Mobile unit added",
      description: "Unit CRN-005 deployed",
      time: "5 hours ago",
      type: "distribution"
    },
    {
      title: "Franchise application",
      description: "New application from John Doe",
      time: "1 day ago",
      type: "franchise"
    },
    {
      title: "Partnership established",
      description: "Agreement with Local NGO",
      time: "2 days ago",
      type: "partnership"
    }
  ]

  const mockEvents = [
    {
      title: "Community Event",
      date: "2024-01-15",
      location: "Central Park",
      attendees: 50
    },
    {
      title: "Franchise Training",
      date: "2024-01-20",
      location: "Training Center",
      attendees: 15
    },
    {
      title: "Marketing Meeting",
      date: "2024-01-25",
      location: "Office",
      attendees: 8
    }
  ]

  // Use mock data if API data is not available
  const stats = data?.stats || mockStats;
  const recentActivities = data?.recentActivities || mockActivities;
  const upcomingEvents = data?.upcomingEvents || mockEvents;

  return (
    <MainLayout>
      <ErrorBoundary>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
              <p className="text-muted-foreground">
                Welcome to CRNMN Business Management System
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Button variant="outline" size="icon">
                  <Bell className="h-4 w-4" />
                </Button>
                {unreadNotifications > 0 && (
                  <Badge 
                    variant="destructive" 
                    className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
                  >
                    {unreadNotifications}
                  </Badge>
                )}
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                {isOnline ? (
                  <>
                    <Wifi className="h-4 w-4 mr-1 text-green-500" />
                    Online
                  </>
                ) : (
                  <>
                    <WifiOff className="h-4 w-4 mr-1 text-red-500" />
                    Offline
                  </>
                )}
              </div>
              <Button onClick={() => refetch()}>
                <Plus className="mr-2 h-4 w-4" />
                New Campaign
              </Button>
            </div>
          </div>

          {/* Loading state */}
          {loading && (
            <div className="flex justify-center items-center h-64">
              <Loading message="Loading dashboard data..." size="lg" />
            </div>
          )}

          {/* Error state */}
          {error && (
            <div className="flex justify-center items-center h-64">
              <div className="text-center">
                <p className="text-destructive mb-4">Failed to load dashboard data</p>
                <Button onClick={() => refetch()}>Retry</Button>
              </div>
            </div>
          )}

          {/* Stats Grid */}
          {!loading && !error && (
            <>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                  <Card key={stat.title}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">
                        {stat.title}
                      </CardTitle>
                      <stat.icon className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{stat.value}</div>
                      <p className="text-xs text-muted-foreground">
                        {stat.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Charts and Activity */}
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
                {/* Chart */}
                <Card className="lg:col-span-4">
                  <CardHeader>
                    <CardTitle>Revenue Overview</CardTitle>
                    <CardDescription>
                      Monthly revenue for the last 6 months
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pl-2">
                    <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                      <BarChart3 className="h-16 w-16" />
                      <span className="ml-2">Chart will be displayed here</span>
                    </div>
                  </CardContent>
                </Card>

                {/* Recent Activity */}
                <Card className="lg:col-span-3">
                  <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                    <CardDescription>
                      Latest updates across all modules
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentActivities.map((activity, index) => (
                        <div key={index} className="flex items-center space-x-4">
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                          <div className="flex-1 space-y-1">
                            <p className="text-sm font-medium leading-none">
                              {activity.title}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {activity.description}
                            </p>
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {activity.time}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Upcoming Events */}
              <Card>
                <CardHeader>
                  <CardTitle>Upcoming Events</CardTitle>
                  <CardDescription>
                    Scheduled events and activities
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {upcomingEvents.map((event, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <Calendar className="h-5 w-5 text-muted-foreground" />
                          <div>
                            <h4 className="font-medium">{event.title}</h4>
                            <p className="text-sm text-muted-foreground">{event.location}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium">{event.date}</p>
                          <p className="text-xs text-muted-foreground">{event.attendees} attendees</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </ErrorBoundary>
    </MainLayout>
  )
}