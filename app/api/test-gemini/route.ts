import { NextRequest, NextResponse } from 'next/server'
import { GoogleGenerativeAI } from '@google/generative-ai'

export async function GET() {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ error: 'API key not set' }, { status: 500 })
    }

    console.log('Testing Gemini API key...')
    console.log('API Key length:', process.env.GEMINI_API_KEY.length)
    console.log('API Key starts with:', process.env.GEMINI_API_KEY.substring(0, 10))

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
    
    // Try to list available models first
    try {
      const models = await genAI.listModels()
      console.log('Available models:', models)
      return NextResponse.json({ 
        success: true, 
        models: models,
        message: 'API key is working, here are available models'
      })
    } catch (listError) {
      console.error('Error listing models:', listError)
      
      // If listing fails, try a simple generation
      const model = genAI.getGenerativeModel({ model: 'gemini-pro' })
      const result = await model.generateContent('Hello')
      const response = await result.response
      const text = response.text()
      
      return NextResponse.json({ 
        success: true, 
        response: text,
        message: 'API key is working, simple generation successful'
      })
    }
  } catch (error) {
    console.error('Gemini API test failed:', error)
    return NextResponse.json({ 
      error: 'API test failed', 
      details: error.message 
    }, { status: 500 })
  }
}
