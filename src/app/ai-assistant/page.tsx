"use client"

import { MainLayout } from "@/components/layout/MainLayout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { 
  Bot, 
  Brain, 
  Lightbulb, 
  TrendingUp, 
  Target,
  MessageSquare,
  BarChart3,
  Users,
  DollarSign,
  Send,
  Sparkles,
  Zap,
  Search,
  FileText,
  Image as ImageIcon
} from "lucide-react"
import { useState } from "react"

export default function AIAssistantDashboard() {
  const [prompt, setPrompt] = useState("")
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hello! I'm your CRNMN AI Assistant. I can help you with marketing strategies, business insights, financial analysis, and more. What would you like to know?",
      timestamp: new Date()
    }
  ])
  const [isLoading, setIsLoading] = useState(false)
  const [selectedTool, setSelectedTool] = useState("chat")

  const aiTools = [
    {
      id: "chat",
      name: "General Chat",
      description: "Ask anything about your business",
      icon: MessageSquare,
      color: "bg-blue-500"
    },
    {
      id: "marketing",
      name: "Marketing Assistant",
      description: "Get campaign ideas and strategies",
      icon: Target,
      color: "bg-green-500"
    },
    {
      id: "financial",
      name: "Financial Analysis",
      description: "Analyze financial data and forecasts",
      icon: DollarSign,
      color: "bg-yellow-500"
    },
    {
      id: "insights",
      name: "Business Insights",
      description: "Get data-driven recommendations",
      icon: Brain,
      color: "bg-purple-500"
    },
    {
      id: "content",
      name: "Content Creator",
      description: "Generate marketing content",
      icon: FileText,
      color: "bg-red-500"
    },
    {
      id: "image",
      name: "Image Generator",
      description: "Create images for marketing",
      icon: ImageIcon,
      color: "bg-indigo-500"
    }
  ]

  const quickActions = [
    {
      title: "Analyze Sales Trend",
      description: "Get insights on your sales performance",
      icon: TrendingUp,
      prompt: "Analyze my sales trend and provide insights for improvement"
    },
    {
      title: "Marketing Ideas",
      description: "Generate creative marketing campaign ideas",
      icon: Lightbulb,
      prompt: "Give me 5 creative marketing campaign ideas for corn desserts"
    },
    {
      title: "Financial Forecast",
      description: "Predict future financial performance",
      icon: BarChart3,
      prompt: "Based on my current data, forecast my financial performance for next quarter"
    },
    {
      title: "Customer Insights",
      description: "Understand customer behavior patterns",
      icon: Users,
      prompt: "Analyze customer behavior and suggest retention strategies"
    }
  ]

  const handleSendMessage = async () => {
    if (!prompt.trim()) return

    const userMessage = {
      role: "user",
      content: prompt,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setIsLoading(true)
    setPrompt("")

    try {
      // Call the AI API
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [...messages, userMessage],
          tool: selectedTool
        })
      })

      if (!response.ok) {
        throw new Error('Failed to get AI response')
      }

      const data = await response.json()
      
      const aiResponse = {
        role: "assistant",
        content: data.response,
        timestamp: new Date(data.timestamp)
      }
      setMessages(prev => [...prev, aiResponse])
      setIsLoading(false)
    } catch (error) {
      console.error("Error getting AI response:", error)
      const errorMessage = {
        role: "assistant",
        content: "I'm sorry, I'm having trouble connecting to my AI services right now. Please try again later.",
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
      setIsLoading(false)
    }
  }

  const handleQuickAction = (actionPrompt: string) => {
    setPrompt(actionPrompt)
    setSelectedTool("chat")
  }

  const handleGenerateInsights = async (type: string) => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/ai/insights', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ type })
      })

      if (!response.ok) {
        throw new Error('Failed to generate insights')
      }

      const data = await response.json()
      
      const insightMessage = {
        role: "assistant",
        content: data.insights,
        timestamp: new Date(data.timestamp)
      }
      setMessages(prev => [...prev, insightMessage])
      setIsLoading(false)
    } catch (error) {
      console.error("Error generating insights:", error)
      const errorMessage = {
        role: "assistant",
        content: "I'm sorry, I'm having trouble generating insights right now. Please try again later.",
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
      setIsLoading(false)
    }
  }

  const handleGenerateContent = async (type: string, topic: string) => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/ai/content', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          type, 
          topic,
          tone: "professional",
          platform: "general"
        })
      })

      if (!response.ok) {
        throw new Error('Failed to generate content')
      }

      const data = await response.json()
      
      const contentMessage = {
        role: "assistant",
        content: data.content,
        timestamp: new Date(data.timestamp)
      }
      setMessages(prev => [...prev, contentMessage])
      setIsLoading(false)
    } catch (error) {
      console.error("Error generating content:", error)
      const errorMessage = {
        role: "assistant",
        content: "I'm sorry, I'm having trouble generating content right now. Please try again later.",
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
      setIsLoading(false)
    }
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight flex items-center space-x-2">
              <Bot className="h-8 w-8 text-blue-600" />
              <span>AI Assistant</span>
              <Badge className="bg-blue-100 text-blue-800">
                <Sparkles className="h-3 w-3 mr-1" />
                Powered by GLM-4.5
              </Badge>
            </h1>
            <p className="text-muted-foreground">
              Your intelligent business companion for marketing, analytics, and growth strategies
            </p>
          </div>
        </div>

        {/* AI Tools */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {aiTools.map((tool) => (
            <Card 
              key={tool.id} 
              className={`cursor-pointer transition-all hover:shadow-md ${
                selectedTool === tool.id ? 'ring-2 ring-blue-500' : ''
              }`}
              onClick={() => setSelectedTool(tool.id)}
            >
              <CardHeader className="pb-2">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 ${tool.color} rounded-lg flex items-center justify-center`}>
                    <tool.icon className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{tool.name}</CardTitle>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription>{tool.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Get instant AI-powered insights and recommendations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {quickActions.map((action, index) => (
                <div 
                  key={index} 
                  className="p-4 border rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  onClick={() => handleQuickAction(action.prompt)}
                >
                  <action.icon className="h-8 w-8 text-blue-600 mb-2" />
                  <h4 className="font-medium mb-1">{action.title}</h4>
                  <p className="text-sm text-muted-foreground">{action.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Chat Interface */}
        <div className="grid gap-6 lg:grid-cols-4">
          {/* Chat Messages */}
          <Card className="lg:col-span-3">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MessageSquare className="h-5 w-5" />
                <span>AI Assistant Chat</span>
                <Badge variant="outline">{aiTools.find(t => t.id === selectedTool)?.name}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[500px] flex flex-col">
                <div className="flex-1 overflow-y-auto space-y-4 mb-4">
                  {messages.map((message, index) => (
                    <div
                      key={index}
                      className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-lg p-3 ${
                          message.role === "user"
                            ? "bg-blue-600 text-white"
                            : "bg-gray-100 dark:bg-gray-800"
                        }`}
                      >
                        <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                        <p className="text-xs mt-1 opacity-70">
                          {message.timestamp.toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex justify-start">
                      <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-3">
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                <div className="flex space-x-2">
                  <Textarea
                    placeholder="Ask me anything about your CRNMN business..."
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="flex-1"
                    rows={2}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault()
                        handleSendMessage()
                      }
                    }}
                  />
                  <Button onClick={handleSendMessage} disabled={isLoading || !prompt.trim()}>
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* AI Capabilities */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Zap className="h-5 w-5" />
                <span>AI Capabilities</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-medium text-sm">📊 Data Analysis</h4>
                  <p className="text-xs text-muted-foreground">
                    Analyze sales, financial data, and customer metrics
                  </p>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full"
                    onClick={() => handleGenerateInsights("sales")}
                  >
                    Analyze Sales
                  </Button>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium text-sm">🎯 Marketing Strategy</h4>
                  <p className="text-xs text-muted-foreground">
                    Generate campaign ideas and marketing strategies
                  </p>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full"
                    onClick={() => handleGenerateContent("marketing", "corn dessert promotion")}
                  >
                    Get Marketing Ideas
                  </Button>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium text-sm">💡 Business Insights</h4>
                  <p className="text-xs text-muted-foreground">
                    Get actionable recommendations for growth
                  </p>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full"
                    onClick={() => handleGenerateInsights("financial")}
                  >
                    Financial Insights
                  </Button>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium text-sm">📝 Content Creation</h4>
                  <p className="text-xs text-muted-foreground">
                    Generate marketing copy and social media content
                  </p>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full"
                    onClick={() => handleGenerateContent("social_media", "corn dessert features")}
                  >
                    Create Content
                  </Button>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium text-sm">🖼️ Image Generation</h4>
                  <p className="text-xs text-muted-foreground">
                    Create images for marketing and promotions
                  </p>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full"
                    onClick={() => setPrompt("Generate an image of delicious corn desserts")}
                  >
                    Generate Image
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* AI Statistics */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">AI Queries</CardTitle>
              <Search className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,247</div>
              <p className="text-xs text-muted-foreground">
                +15% from last week
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Insights Generated</CardTitle>
              <Brain className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">856</div>
              <p className="text-xs text-muted-foreground">
                Actionable business insights
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Content Created</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">342</div>
              <p className="text-xs text-muted-foreground">
                Marketing pieces generated
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Time Saved</CardTitle>
              <Sparkles className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">156h</div>
              <p className="text-xs text-muted-foreground">
                This month
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  )
}