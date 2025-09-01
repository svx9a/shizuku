import VoiceChatInterface from "@/components/voice-chat-interface"
import Live2DWidget from "@/components/live2d-widget"

export default function HomePage() {
  return (
    <div className="h-screen">
      <VoiceChatInterface />
      <Live2DWidget />
    </div>
  )
}
