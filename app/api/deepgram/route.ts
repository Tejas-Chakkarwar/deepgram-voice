import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@deepgram/sdk'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const audioFile = formData.get('audio') as File

    if (!audioFile) {
      return NextResponse.json({ error: 'No audio file provided' }, { status: 400 })
    }

    const deepgram = createClient(process.env.DEEPGRAM_API_KEY!)

    // Convert File to Buffer
    const audioBuffer = Buffer.from(await audioFile.arrayBuffer())

    console.log('Sending audio to Deepgram, size:', audioBuffer.length, 'bytes')

    const { result, error } = await deepgram.listen.prerecorded.transcribeFile(
      audioBuffer,
      {
        model: 'nova-2',
        smart_format: true,
      }
    )

    if (error) {
      console.error('Deepgram error:', error)
      return NextResponse.json({ error: 'Failed to transcribe audio' }, { status: 500 })
    }

    console.log('Deepgram result:', JSON.stringify(result, null, 2))

    const transcript = result?.results?.channels?.[0]?.alternatives?.[0]?.transcript || ''
    console.log('Extracted transcript:', transcript)

    return NextResponse.json({ transcript })
  } catch (error) {
    console.error('Error in Deepgram API:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
