import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextRequest, NextResponse } from 'next/server';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(request: NextRequest) {
  try {
    const { messages, file } = await request.json();

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: 'Gemini API key not configured' },
        { status: 500 }
      );
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });

    // Convert messages to Gemini format
    const history = messages.slice(0, -1).map((msg: any) => ({
      role: msg.role === 'model' ? 'model' : 'user',
      parts: [{ text: msg.text }],
    }));

    const chat = model.startChat({ history });

    let prompt = messages[messages.length - 1].text;

    // Handle file upload if present
    if (file) {
      const fileData = {
        inlineData: {
          data: file.data,
          mimeType: file.mimeType,
        },
      };
      
      const result = await model.generateContent([prompt, fileData]);
      const response = await result.response;
      const text = response.text();

      return NextResponse.json({ text });
    } else {
      // Text-only conversation
      const result = await chat.sendMessage(prompt);
      const response = await result.response;
      const text = response.text();

      return NextResponse.json({ text });
    }
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { error: 'Failed to generate response' },
      { status: 500 }
    );
  }
}
