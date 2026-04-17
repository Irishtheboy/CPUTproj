import { NextRequest, NextResponse } from "next/server";
import { AIEvaluation } from "@/lib/types";

export async function POST(req: NextRequest) {
  try {
    const { response, taskTitle, taskType } = await req.json();

    if (!response || response.trim().length < 10) {
      return NextResponse.json(
        { error: "Response is too short to evaluate." },
        { status: 400 }
      );
    }

    const apiKey = process.env.OPENROUTER_API_KEY;

    // If no API key, return a mock evaluation for demo purposes
    if (!apiKey || apiKey === "your_openrouter_api_key") {
      const mockEval = getMockEvaluation(response);
      return NextResponse.json(mockEval);
    }

    const prompt = `You are an expert hospitality industry evaluator. Evaluate the following student response to a hospitality task.

Task Title: "${taskTitle}"
Task Type: ${taskType}
Student Response: "${response}"

Evaluate for: professionalism, problem-solving, communication, empathy, and industry knowledge.

Return ONLY valid JSON in this exact format:
{
  "score": <number 0-100>,
  "feedback": "<2-3 sentences of constructive feedback>",
  "skills": ["<skill1>", "<skill2>", "<skill3>"]
}`;

    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://hospibridge.vercel.app",
        "X-Title": "HospiBridge",
      },
      body: JSON.stringify({
        model: "mistralai/mistral-7b-instruct:free",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.3,
        max_tokens: 300,
      }),
    });

    if (!res.ok) {
      const mockEval = getMockEvaluation(response);
      return NextResponse.json(mockEval);
    }

    const data = await res.json();
    const content = data.choices?.[0]?.message?.content ?? "";

    // Extract JSON from response
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return NextResponse.json(getMockEvaluation(response));
    }

    const evaluation: AIEvaluation = JSON.parse(jsonMatch[0]);
    return NextResponse.json(evaluation);
  } catch (err) {
    console.error("AI evaluation error:", err);
    return NextResponse.json(getMockEvaluation(""));
  }
}

function getMockEvaluation(response: string): AIEvaluation {
  const length = response.trim().length;
  const baseScore = Math.min(95, Math.max(45, 50 + Math.floor(length / 15)));

  return {
    score: baseScore,
    feedback:
      "Your response demonstrates a good understanding of hospitality principles. You showed empathy towards the guest and proposed practical solutions. To improve further, consider adding more specific steps and anticipating follow-up concerns from the guest.",
    skills: [
      "Communication",
      "Problem-solving",
      "Customer Service",
      "Professionalism",
    ],
  };
}
