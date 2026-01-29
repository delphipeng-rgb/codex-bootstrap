import React from "react";

interface RecipeViewProps {
  text: string;
}

export default function RecipeView({ text }: RecipeViewProps) {
  return (
    <pre className="whitespace-pre-wrap rounded-lg border border-gray-200 bg-white p-4 text-sm leading-relaxed">
      {text}
    </pre>
  );
}
