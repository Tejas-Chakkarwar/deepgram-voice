'use client'

import { useState, useRef } from 'react'
import { Mic, MicOff } from 'lucide-react'

interface VoiceInputProps {
  onTranscript: (text: string) => void
}

export default function VoiceInput({ onTranscript }: VoiceInputProps) {
  const [isRecording, setIsRecording] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const audioChunksRef = useRef<Blob[]>([])

  const startRecording = async () => {
    try {
      console.log('Starting recording...')
      
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: true
      })
      
      console.log('Microphone access granted')
      
      // Try different MIME types for better browser compatibility
      let mimeType = 'audio/webm;codecs=opus'
      if (!MediaRecorder.isTypeSupported(mimeType)) {
        mimeType = 'audio/webm'
        if (!MediaRecorder.isTypeSupported(mimeType)) {
          mimeType = 'audio/mp4'
          if (!MediaRecorder.isTypeSupported(mimeType)) {
            mimeType = ''
          }
        }
      }
      
      console.log('Using MIME type:', mimeType || 'default')
      
      const options = mimeType ? { mimeType } : {}
      const mediaRecorder = new MediaRecorder(stream, options)
      mediaRecorderRef.current = mediaRecorder
      audioChunksRef.current = []

      mediaRecorder.ondataavailable = (event) => {
        console.log('Data available:', event.data.size, 'bytes')
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data)
        }
      }

      mediaRecorder.onstop = async () => {
        console.log('Recording stopped, processing audio...')
        const audioBlob = new Blob(audioChunksRef.current, { type: mimeType || 'audio/webm' })
        console.log('Audio blob created:', audioBlob.size, 'bytes')
        await processAudio(audioBlob)
        stream.getTracks().forEach(track => track.stop())
      }

      mediaRecorder.onerror = (event) => {
        console.error('MediaRecorder error:', event)
        setIsRecording(false)
        alert('Recording error occurred')
      }

      mediaRecorder.start(1000) // Collect data every 1 second
      setIsRecording(true)
      console.log('Recording started')
    } catch (error) {
      console.error('Error accessing microphone:', error)
      alert(`Microphone error: ${error.message}`)
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
    }
  }

  const processAudio = async (audioBlob: Blob) => {
    setIsProcessing(true)
    try {
      console.log('Processing audio blob:', audioBlob.size, 'bytes')
      
      const formData = new FormData()
      formData.append('audio', audioBlob, 'recording.webm')

      const response = await fetch('/api/deepgram', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        const errorText = await response.text()
        console.error('API Error:', response.status, errorText)
        throw new Error(`Failed to process audio: ${response.status}`)
      }

      const data = await response.json()
      console.log('Deepgram response:', data)
      
      if (data.transcript) {
        onTranscript(data.transcript)
      } else {
        console.warn('No transcript received from Deepgram')
        alert('No speech detected. Please try speaking again.')
      }
    } catch (error) {
      console.error('Error processing audio:', error)
      alert(`Failed to process voice input: ${error.message}`)
    } finally {
      setIsProcessing(false)
    }
  }

  const handleClick = () => {
    console.log('Voice button clicked, isRecording:', isRecording)
    if (isRecording) {
      stopRecording()
    } else {
      startRecording()
    }
  }

  return (
    <button
      onClick={handleClick}
      disabled={isProcessing}
      className={`voice-button ${
        isRecording ? 'voice-button-recording' : 'voice-button-idle'
      } ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
      title={isRecording ? 'Stop recording' : 'Start voice input'}
    >
      {isProcessing ? (
        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
      ) : isRecording ? (
        <MicOff className="w-5 h-5" />
      ) : (
        <Mic className="w-5 h-5" />
      )}
    </button>
  )
}
