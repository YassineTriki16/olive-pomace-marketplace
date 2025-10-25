"use client"

import { useState, useEffect, useRef } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Send, User, Bot } from "lucide-react"
import { DEMO_LISTINGS } from "@/lib/data"

interface Message {
  id: string
  sender: "buyer" | "seller"
  message: string
  timestamp: Date
}

interface Seller {
  id: number
  name: string
  city: string
  phone: string
}

export default function ChatPage() {
  const params = useParams()
  const router = useRouter()
  const sellerId = params.sellerId as string
  const [seller, setSeller] = useState<Seller | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    const fetchSellerAndMessages = async () => {
      try {
        // First try to get seller from demo data as fallback
        const demoListing = DEMO_LISTINGS.find((l) => l.id === parseInt(sellerId))
        
        // Fetch seller information from API
        const sellerRes = await fetch(`/api/listings/${sellerId}`)
        
        let currentSeller: Seller | null = null;
        
        if (sellerRes.ok) {
          const sellerData = await sellerRes.json()
          console.log('API Seller data:', sellerData) // Debug log
          
          if (sellerData.listing) {
            currentSeller = {
              id: sellerData.listing.id,
              name: sellerData.listing.seller_name,
              city: sellerData.listing.city,
              phone: sellerData.listing.seller_phone
            }
            setSeller(currentSeller)
          }
        }
        
        // If API failed or no data, use demo data
        if (!currentSeller && demoListing) {
          console.log('Using demo data for seller:', demoListing.seller_name)
          currentSeller = {
            id: demoListing.id,
            name: demoListing.seller_name,
            city: demoListing.city,
            phone: demoListing.seller_phone
          }
          setSeller(currentSeller)
        }
        
        // If still no seller data, use fallback
        if (!currentSeller) {
          console.error('No seller data found for ID:', sellerId)
          currentSeller = {
            id: parseInt(sellerId),
            name: `Seller ${sellerId}`,
            city: "Unknown",
            phone: "Not available"
          }
          setSeller(currentSeller)
        }

        // Load existing messages from localStorage
        const savedMessages = localStorage.getItem(`chat_${sellerId}`)
        if (savedMessages) {
          const parsedMessages = JSON.parse(savedMessages).map((msg: any) => ({
            ...msg,
            timestamp: new Date(msg.timestamp)
          }))
          setMessages(parsedMessages)
        } else {
          // Start with empty conversation - buyer sends first message
          setMessages([])
        }
      } catch (error) {
        console.error("Failed to fetch seller data:", error)
        // Set fallback seller data
        const fallbackSeller: Seller = {
          id: parseInt(sellerId),
          name: `Seller ${sellerId}`,
          city: "Unknown",
          phone: "Not available"
        }
        setSeller(fallbackSeller)
        
        // Start with empty conversation - buyer sends first message
        setMessages([])
      } finally {
        setIsLoading(false)
      }
    }

    if (sellerId) {
      fetchSellerAndMessages()
    }
  }, [sellerId])

  const sendMessage = () => {
    if (!newMessage.trim()) return

    const buyerMessage: Message = {
      id: Date.now().toString(),
      sender: "buyer",
      message: newMessage.trim(),
      timestamp: new Date()
    }

    const updatedMessages = [...messages, buyerMessage]
    setMessages(updatedMessages)
    setNewMessage("")

    // Save to localStorage
    localStorage.setItem(`chat_${sellerId}`, JSON.stringify(updatedMessages))

    // Check if this is the first message from buyer
    const isFirstBuyerMessage = messages.filter(msg => msg.sender === "buyer").length === 0

    // Only respond if this is the first message from buyer
    if (isFirstBuyerMessage) {
      // Simulate seller response after a delay
      setTimeout(() => {
        const sellerResponse: Message = {
          id: (Date.now() + 1).toString(),
          sender: "seller",
          message: "Marhbee bik",
          timestamp: new Date()
        }

        const finalMessages = [...updatedMessages, sellerResponse]
        setMessages(finalMessages)
        localStorage.setItem(`chat_${sellerId}`, JSON.stringify(finalMessages))
      }, 1500)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-primary/5 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading conversation...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-primary/5">
      {/* Header */}
      <header className="border-b border-border/30 bg-background/80 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.back()}
              className="hover:bg-muted/50"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Marketplace
            </Button>
            <div className="flex-1">
              <h1 className="text-xl font-semibold">Chat with {seller.name}</h1>
              <p className="text-sm text-muted-foreground">{seller.city}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Chat Container */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        <Card className="h-[calc(100vh-200px)] flex flex-col">
          <CardHeader className="border-b border-border/50 pb-4">
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Conversation with {seller.name}
            </CardTitle>
          </CardHeader>
          
          <CardContent className="flex-1 flex flex-col p-0">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === "buyer" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[70%] rounded-2xl px-4 py-3 ${
                      message.sender === "buyer"
                        ? "!bg-[#889063] text-white"
                        : "bg-muted text-foreground"
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      {message.sender === "seller" ? (
                        <Bot className="h-4 w-4" />
                      ) : (
                        <User className="h-4 w-4" />
                      )}
                      <span className="text-xs font-medium opacity-70">
                        {message.sender === "buyer" ? "You" : seller.name}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed">{message.message}</p>
                    <p className="text-xs opacity-60 mt-1">
                      {message.timestamp.toLocaleTimeString([], { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </p>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Message Input */}
            <div className="border-t border-border/50 p-4">
              <div className="flex gap-2">
                <Input
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="flex-1"
                />
                <Button
                  onClick={sendMessage}
                  disabled={!newMessage.trim()}
                  className="!bg-[#889063] hover:!bg-[#7a8056]"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
