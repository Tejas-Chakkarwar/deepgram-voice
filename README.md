# Voice Chat Application

A Next.js application that provides an interactive chat interface with voice input using Deepgram and text generation using Google's Gemini AI.

## Features

- **Text Input**: Type messages and send them with Enter key
- **Voice Input**: Record audio and convert to text using Deepgram
- **AI Responses**: Get intelligent responses from Google's Gemini AI
- **Voice Output**: Convert AI responses to speech using Deepgram TTS
- **Modern UI**: Clean, responsive interface with Tailwind CSS

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Create a `.env.local` file in the root directory and add your API keys:

```env
DEEPGRAM_API_KEY=your_deepgram_api_key_here
NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here
```

### 3. Get API Keys

#### Deepgram API Key
1. Go to [Deepgram Console](https://console.deepgram.com/)
2. Sign up or log in
3. Create a new project
4. Copy your API key from the project settings

#### Gemini API Key
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Create a new API key
4. Copy the generated key

### 4. Run the Application

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Text Input**: Type your message in the input field and press Enter or click Send
2. **Voice Input**: Click the microphone button to start recording, click again to stop
3. **Voice Output**: Click the speaker icon next to AI responses to hear them spoken aloud
4. **Copy Text**: Click the copy icon to copy AI responses to clipboard

## Technologies Used

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **Deepgram**: Speech-to-text and text-to-speech
- **Google Gemini**: AI text generation
- **Lucide React**: Beautiful icons

## API Endpoints

- `POST /api/deepgram`: Converts audio to text
- `POST /api/gemini`: Generates AI responses
- `POST /api/tts`: Converts text to speech

## Browser Compatibility

- Modern browsers with WebRTC support for microphone access
- Chrome, Firefox, Safari, Edge (latest versions)

## Troubleshooting

1. **Microphone Access**: Ensure your browser has permission to access the microphone
2. **API Keys**: Verify your API keys are correctly set in `.env.local`
3. **Network**: Ensure you have a stable internet connection for API calls
