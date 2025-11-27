import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: Request) {
    try {
        const { question } = await request.json();

        if (!question) {
            return NextResponse.json(
                { error: 'Question is required' },
                { status: 400 }
            );
        }

        const prompt = `Answer the following cooking-related question: ${question}`;

        const chatCompletion = await openai.chat.completions.create({
            messages: [{ role: "user", content: prompt }],
            model: "gpt-3.5-turbo",
        });

        return NextResponse.json({
            answer: chatCompletion.choices[0].message.content
        });
    } catch (error) {
        console.error('Error answering question:', error);
        const message = error instanceof Error ? error.message : 'Failed to get answer';
        return NextResponse.json(
            { error: message },
            { status: 500 }
        );
    }
}
