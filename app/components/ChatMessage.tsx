'use client'

import { useState } from 'react'
import { Volume2, Copy, Check } from 'lucide-react'

interface Message {
  id: string
  text: string
  isUser: boolean
  timestamp: Date
}

interface ChatMessageProps {
  message: Message
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleTextToSpeech = async () => {
    if (isPlaying) return
    
    setIsPlaying(true)
    try {
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: message.text }),
      })

      if (!response.ok) {
        throw new Error('Failed to convert text to speech')
      }

      const audioBlob = await response.blob()
      const audioUrl = URL.createObjectURL(audioBlob)
      const audio = new Audio(audioUrl)
      
      audio.onended = () => {
        setIsPlaying(false)
        URL.revokeObjectURL(audioUrl)
      }
      
      audio.play()
    } catch (error) {
      console.error('Error with text-to-speech:', error)
      setIsPlaying(false)
    }
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Failed to copy text:', error)
    }
  }

  return (
    <div className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`chat-bubble ${message.isUser ? 'user-bubble' : 'ai-bubble'}`}>
        <div className="whitespace-pre-wrap">{message.text}</div>
        
        {!message.isUser && (
          <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-200">
            <div className="flex items-center space-x-2">
              <button
                onClick={handleTextToSpeech}
                disabled={isPlaying}
                className="p-1 rounded hover:bg-gray-200 transition-colors"
                title="Play audio"
              >
                <Volume2 className={`w-4 h-4 ${isPlaying ? 'text-blue-500' : 'text-gray-500'}`} />
              </button>
              
              <button
                onClick={handleCopy}
                className="p-1 rounded hover:bg-gray-200 transition-colors"
                title="Copy text"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-green-500" />
                ) : (
                  <Copy className="w-4 h-4 text-gray-500" />
                )}
              </button>
            </div>
            
            <span className="text-xs text-gray-500">
              {message.timestamp.toLocaleTimeString()}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
