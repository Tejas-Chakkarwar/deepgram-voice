import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@deepgram/sdk'

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json()

    if (!text) {
      return NextResponse.json({ error: 'No text provided' }, { status: 400 })
    }

    // Check if API key is set
    if (!process.env.DEEPGRAM_API_KEY) {
      console.error('DEEPGRAM_API_KEY is not set')
      return NextResponse.json({ error: 'Deepgram API key not configured' }, { status: 500 })
    }

    console.log('Calling Deepgram TTS with text:', text.substring(0, 50) + '...')

    const deepgram = createClient(process.env.DEEPGRAM_API_KEY!)

    const { result, error } = await deepgram.speak.request(
      { text },
      {
        model: 'aura-asteria-en',
        encoding: 'opus',
        container: 'opus',
      }
    )

    if (error) {
      console.error('Deepgram TTS error:', error)
      return NextResponse.json({ error: 'Failed to generate speech', details: error.message }, { status: 500 })
    }

    console.log('Deepgram TTS successful, converting to buffer...')

    // Convert the result to a buffer
    const audioBuffer = Buffer.from(await result.arrayBuffer())

    console.log('Audio buffer created, size:', audioBuffer.length)

    return new NextResponse(audioBuffer, {
      headers: {
        'Content-Type': 'audio/opus',
        'Content-Length': audioBuffer.length.toString(),
      },
    })
  } catch (error) {
    console.error('Error in TTS API:', error)
    console.error('Error details:', {
      message: error instanceof Error ? error.message : String(error),
      stack: error instanceof Error ? error.stack : undefined,
      name: error instanceof Error ? error.name : 'Unknown'
    })
    return NextResponse.json({ 
      error: 'Internal server error', 
      details: error instanceof Error ? error.message : String(error)
    }, { status: 500 })
  }
}
