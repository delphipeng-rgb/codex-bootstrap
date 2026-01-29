import { NextResponse } from "next/server";
import type { Language, RecipeIR } from "@core/domain/types";
import { buildLocalizationPrompt } from "@core/ai/prompts";
import { validateNoNewNumbers } from "@core/ai/validate";
import { renderRecipe } from "@core/localize/render";

interface TranslateRequest {
  recipeIR: RecipeIR;
  targetLanguage: Exclude<Language, "original">;
}

export async function POST(request: Request) {
  const body = (await request.json()) as TranslateRequest;
  const { recipeIR, targetLanguage } = body;

  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json(
      { error: "Missing OPENAI_API_KEY" },
      { status: 500 }
    );
  }

  const { system, user } = buildLocalizationPrompt(recipeIR, targetLanguage);

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: system },
        { role: "user", content: user }
      ],
      temperature: 0.2
    })
  });

  if (!response.ok) {
    return NextResponse.json({ error: "AI request failed" }, { status: 500 });
  }

  const data = (await response.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const text = data.choices?.[0]?.message?.content?.trim();

  if (!text) {
    return NextResponse.json({ error: "Empty AI response" }, { status: 500 });
  }

  const sourceText = renderRecipe(recipeIR, "original");
  if (!validateNoNewNumbers(sourceText, text)) {
    return NextResponse.json({ error: "AI validation failed" }, { status: 400 });
  }

  return NextResponse.json({ text });
}
