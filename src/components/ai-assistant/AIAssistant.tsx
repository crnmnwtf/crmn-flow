"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { 
  MessageSquare, 
  Send, 
  Bot, 
  User,
  Lightbulb,
  TrendingUp,
  Target,
  AlertCircle,
  CheckCircle,
  Clock
} from "lucide-react"

interface Message {
  id: string
  type: "user" | "assistant"
  content: string
  timestamp: Date
  category?: "insight" | "recommendation" | "alert" | "general"
}

interface AIAssistantProps {
  className?: string
}

export function AIAssistant({ className }: AIAssistantProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "assistant",
      content: "Hello! I'm your CRNMN AI Assistant. I can help you analyze business data, provide insights, and offer recommendations. How can I assist you today?",
      timestamp: new Date(),
      category: "general"
    }
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSendMessage = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: input,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    try {
      // Simulate AI response (in real implementation, this would call the Z-AI API)
      setTimeout(() => {
        const aiResponse = generateAIResponse(input)
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          type: "assistant",
          content: aiResponse.content,
          timestamp: new Date(),
          category: aiResponse.category
        }
        setMessages(prev => [...prev, assistantMessage])
        setIsLoading(false)
      }, 1000)
    } catch (error) {
      console.error("Error getting AI response:", error)
      setIsLoading(false)
    }
  }

  const generateAIResponse = (userInput: string): { content: string; category: "insight" | "recommendation" | "alert" | "general" } => {
    const input = userInput.toLowerCase()
    
    if (input.includes("revenue") || input.includes("sales")) {
      return {
        content: "Based on your current data, I notice that your mobile units are generating 38% of total revenue, with a 15% growth rate. Consider optimizing routes during peak hours to increase sales further.",
        category: "insight"
      }
    }
    
    if (input.includes("franchise") || input.includes("expansion")) {
      return {
        content: "Your franchise program shows strong potential with 6 active locations. I recommend focusing on the Penang area for your next expansion, as market analysis shows high demand there.",
        category: "recommendation"
      }
    }
    
    if (input.includes("cost") || input.includes("expense")) {
      return {
        content: "Alert: Your marketing budget is at 84% utilization with 2 weeks remaining in the month. Consider adjusting campaign spending to avoid budget overruns.",
        category: "alert"
      }
    }
    
    if (input.includes("community") || input.includes("event")) {
      return {
        content: "Your community engagement is excellent with 2,500 members. The upcoming Corn Dessert Workshop is fully booked - consider scheduling additional sessions to meet demand.",
        category: "recommendation"
      }
    }
    
    if (input.includes("inventory") || input.includes("stock")) {
      return {
        content: "Inventory analysis shows that your Classic Corn dessert has the highest turnover rate at 8.2x. The Caramel flavor is showing strong growth at 18% - consider increasing stock levels.",
        category: "insight"
      }
    }
    
    // Default response
    return {
      content: "I can help you with various aspects of your CRNMN business including sales analysis, franchise management, marketing optimization, community engagement, and financial planning. What specific area would you like to explore?",
      category: "general"
    }
  }

  const getCategoryIcon = (category?: string) => {
    switch (category) {
      case "insight":
        return <Lightbulb className="h-4 w-4 text-yellow-500" />
      case "recommendation":
        return <Target className="h-4 w-4 text-blue-500" />
      case "alert":
        return <AlertCircle className="h-4 w-4 text-red-500" />
      default:
        return <Bot className="h-4 w-4 text-gray-500" />
    }
  }

  const getCategoryColor = (category?: string) => {
    switch (category) {
      case "insight":
        return "bg-yellow-100 text-yellow-800"
      case "recommendation":
        return "bg-blue-100 text-blue-800"
      case "alert":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <>
      {/* Floating button */}
      <Button
        size="lg"
        className="fixed bottom-6 right-6 z-50 rounded-full w-14 h-14 shadow-lg"
        onClick={() => setIsOpen(!isOpen)}
      >
        <MessageSquare className="h-6 w-6" />
      </Button>

      {/* Assistant panel */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-96 h-[600px] bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Bot className="h-5 w-5 text-blue-600" />
                <h3 className="font-semibold">CRNMN AI Assistant</h3>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
              >
                ×
              </Button>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Your intelligent business advisor
            </p>
          </div>

          {/* Messages */}
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${
                      message.type === "user"
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
                    }`}
                  >
                    <div className="flex items-start space-x-2">
                      {message.type === "assistant" && getCategoryIcon(message.category)}
                      <div className="flex-1">
                        <p className="text-sm">{message.content}</p>
                        {message.category && message.type === "assistant" && (
                          <Badge
                            variant="secondary"
                            className={`text-xs mt-2 ${getCategoryColor(message.category)}`}
                          >
                            {message.category}
                          </Badge>
                        )}
                        <p className="text-xs opacity-70 mt-2">
                          {message.timestamp.toLocaleTimeString()}
                        </p>
                      </div>
                      {message.type === "user" && (
                        <User className="h-4 w-4 opacity-70" />
                      )}
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-3">
                    <div className="flex items-center space-x-2">
                      <Bot className="h-4 w-4" />
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {/* Quick actions */}
          <div className="p-3 border-t border-gray-200 dark:border-gray-700">
            <div className="flex flex-wrap gap-2 mb-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setInput("Analyze my revenue trends")}
              >
                <TrendingUp className="h-3 w-3 mr-1" />
                Revenue
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setInput("Give me franchise recommendations")}
              >
                <Target className="h-3 w-3 mr-1" />
                Franchise
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setInput("Check my budget status")}
              >
                <AlertCircle className="h-3 w-3 mr-1" />
                Budget
              </Button>
            </div>

            {/* Input area */}
            <div className="flex space-x-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything..."
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                disabled={isLoading}
              />
              <Button
                size="icon"
                onClick={handleSendMessage}
                disabled={isLoading || !input.trim()}
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}