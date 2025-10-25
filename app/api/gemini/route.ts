import { NextRequest, NextResponse } from 'next/server'
import { generateWithGemini } from '@/lib/gemini'

export async function POST(request: NextRequest) {
  try {
    const { message, analysisType } = await request.json()

    if (!message) {
      return NextResponse.json({ error: 'No message provided' }, { status: 400 })
    }

    // Check if API key is set
    if (!process.env.GEMINI_API_KEY) {
      console.error('GEMINI_API_KEY is not set')
      return NextResponse.json({ error: 'Gemini API key not configured' }, { status: 500 })
    }

    console.log('Calling Gemini API with message:', message)

    // Create a conversational prompt
    const prompt = `You are a helpful AI assistant. Please respond to the following message in a conversational and helpful manner: ${message}`

    const response = await generateWithGemini(prompt, "gemini-2.0-flash-lite")

    console.log('Gemini response received:', response.substring(0, 100) + '...')

    return NextResponse.json({ response })
  } catch (error) {
    console.error('Error in Gemini API:', error)
    console.error('Error details:', {
      message: error instanceof Error ? error.message : String(error),
      stack: error instanceof Error ? error.stack : undefined,
      name: error instanceof Error ? error.name : 'Unknown'
    })
    return NextResponse.json({ 
      error: 'Failed to generate response', 
      details: error instanceof Error ? error.message : String(error)
    }, { status: 500 })
  }
}
