"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  MicrophoneIcon,
  SpeakerWaveIcon,
  StopIcon,
  PaperAirplaneIcon,
  Cog6ToothIcon,
} from "@heroicons/react/24/outline"

interface Message {
  id: string
  text: string
  isUser: boolean
  timestamp: Date
  isVoice?: boolean
}

export default function VoiceChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "สวัสดีครับ! ผมคือ Botdee ผู้ช่วยเสียงภาษาไทย พร้อมช่วยเหลือคุณแล้วครับ",
      isUser: false,
      timestamp: new Date(),
    },
  ])
  const [inputText, setInputText] = useState("")
  const [isListening, setIsListening] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [voiceLevel, setVoiceLevel] = useState(0)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = () => {
    if (!inputText.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      isUser: true,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputText("")

    // Simulate bot response
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: "ขอบคุณสำหรับข้อความครับ ผมเข้าใจแล้ว มีอะไรให้ช่วยเหลือเพิ่มเติมไหมครับ?",
        isUser: false,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, botResponse])
    }, 1000)
  }

  const handleVoiceToggle = () => {
    if (isListening) {
      setIsListening(false)
      setVoiceLevel(0)
    } else {
      setIsListening(true)
      // Simulate voice level animation
      const interval = setInterval(() => {
        setVoiceLevel(Math.random() * 100)
      }, 100)

      setTimeout(() => {
        clearInterval(interval)
        setIsListening(false)
        setVoiceLevel(0)

        // Add voice message
        const voiceMessage: Message = {
          id: Date.now().toString(),
          text: "สวัสดีครับ ผมต้องการความช่วยเหลือเรื่องการใช้งานแอปพลิเคชัน",
          isUser: true,
          timestamp: new Date(),
          isVoice: true,
        }
        setMessages((prev) => [...prev, voiceMessage])

        // Bot response
        setTimeout(() => {
          const botResponse: Message = {
            id: (Date.now() + 1).toString(),
            text: "แน่นอนครับ ผมยินดีช่วยเหลือเรื่องการใช้งานแอปพลิเคชัน คุณมีคำถามเฉพาะเจาะจงอะไรไหมครับ?",
            isUser: false,
            timestamp: new Date(),
          }
          setMessages((prev) => [...prev, botResponse])
        }, 1000)
      }, 3000)
    }
  }

  const handlePlayVoice = (messageId: string) => {
    setIsPlaying(true)
    // Simulate voice playback
    setTimeout(() => {
      setIsPlaying(false)
    }, 2000)
  }

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <span className="text-primary-foreground font-bold">B</span>
            </div>
            <div>
              <h1 className="font-bold text-foreground">Botdee</h1>
              <p className="text-sm text-muted-foreground">ผู้ช่วยเสียงภาษาไทย</p>
            </div>
          </div>
          <Button variant="ghost" size="sm">
            <Cog6ToothIcon className="w-5 h-5" />
          </Button>
        </div>
      </header>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.isUser ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-xs lg:max-w-md ${message.isUser ? "order-2" : "order-1"}`}>
              <Card
                className={`${message.isUser ? "bg-primary text-primary-foreground" : "bg-card text-card-foreground"}`}
              >
                <CardContent className="p-3">
                  <div className="flex items-start gap-2">
                    <p className="text-sm leading-relaxed">{message.text}</p>
                    {!message.isUser && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="p-1 h-auto"
                        onClick={() => handlePlayVoice(message.id)}
                        disabled={isPlaying}
                      >
                        <SpeakerWaveIcon className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs opacity-70">
                      {message.timestamp.toLocaleTimeString("th-TH", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                    {message.isVoice && (
                      <Badge variant="secondary" className="text-xs">
                        เสียง
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Voice Level Indicator */}
      {isListening && (
        <div className="px-4 py-2">
          <div className="flex items-center justify-center gap-1">
            <span className="text-sm text-muted-foreground">กำลังฟัง...</span>
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="w-1 bg-primary rounded-full transition-all duration-100"
                  style={{
                    height: `${Math.max(4, (voiceLevel / 100) * 20 + Math.random() * 10)}px`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="border-t border-border bg-card p-4">
        <div className="flex items-center gap-2">
          <div className="flex-1 flex items-center gap-2">
            <Input
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="พิมพ์ข้อความหรือกดไมค์เพื่อพูด..."
              className="flex-1"
              onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
            />
            <Button variant="outline" size="sm" onClick={handleSendMessage} disabled={!inputText.trim()}>
              <PaperAirplaneIcon className="w-4 h-4" />
            </Button>
          </div>
          <Button
            variant={isListening ? "destructive" : "default"}
            size="sm"
            onClick={handleVoiceToggle}
            className={`${isListening ? "animate-pulse" : ""}`}
          >
            {isListening ? <StopIcon className="w-5 h-5" /> : <MicrophoneIcon className="w-5 h-5" />}
          </Button>
        </div>

        <div className="flex items-center justify-center mt-2 gap-4 text-xs text-muted-foreground">
          <span>🇹🇭 ภาษาไทย</span>
          <span>•</span>
          <span>กดไมค์เพื่อพูด</span>
          <span>•</span>
          <span>กด Enter เพื่อส่ง</span>
        </div>
      </div>
    </div>
  )
}
