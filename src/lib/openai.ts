import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // This is the default and can be omitted
});

export async function generateRecipe(ingredients: string[]) {
  const prompt = `Generate a recipe based on the following ingredients: ${ingredients.join(", ")}. Provide a name, ingredients list, and instructions.`;
  const chatCompletion = await openai.chat.completions.create({
    messages: [{ role: "user", content: prompt }],
    model: "gpt-3.5-turbo",
  });
  return chatCompletion.choices[0].message.content;
}

export async function answerQuestion(question: string) {
  const prompt = `Answer the following cooking-related question: ${question}`;
  const chatCompletion = await openai.chat.completions.create({
    messages: [{ role: "user", content: prompt }],
    model: "gpt-3.5-turbo",
  });
  return chatCompletion.choices[0].message.content;
}

export async function summarizeRecipe(recipeText: string) {
  const prompt = `Summarize the following recipe: ${recipeText}`;
  const chatCompletion = await openai.chat.completions.create({
    messages: [{ role: "user", content: prompt }],
    model: "gpt-3.5-turbo",
  });
  return chatCompletion.choices[0].message.content;
}
