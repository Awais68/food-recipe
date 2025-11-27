import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: Request) {
    try {
        const { ingredients } = await request.json();

        if (!ingredients || !Array.isArray(ingredients)) {
            return NextResponse.json(
                { error: 'Ingredients array is required' },
                { status: 400 }
            );
        }

        const prompt = `Generate a recipe based on the following ingredients: ${ingredients.join(", ")}. Provide a name, ingredients list, and instructions.`;

        const chatCompletion = await openai.chat.completions.create({
            messages: [{ role: "user", content: prompt }],
            model: "gpt-3.5-turbo",
        });

        return NextResponse.json({
            recipe: chatCompletion.choices[0].message.content
        });
    } catch (error) {
        console.error('Error generating recipe:', error);
        const message = error instanceof Error ? error.message : 'Failed to generate recipe';
        return NextResponse.json(
            { error: message },
            { status: 500 }
        );
    }
}
