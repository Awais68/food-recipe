import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: Request) {
    try {
        const { recipeText } = await request.json();

        if (!recipeText) {
            return NextResponse.json(
                { error: 'Recipe text is required' },
                { status: 400 }
            );
        }

        const prompt = `Summarize the following recipe: ${recipeText}`;

        const chatCompletion = await openai.chat.completions.create({
            messages: [{ role: "user", content: prompt }],
            model: "gpt-3.5-turbo",
        });

        return NextResponse.json({
            summary: chatCompletion.choices[0].message.content
        });
    } catch (error) {
        console.error('Error summarizing recipe:', error);
        const message = error instanceof Error ? error.message : 'Failed to summarize recipe';
        return NextResponse.json(
            { error: message },
            { status: 500 }
        );
    }
}
