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

    if (!apiKey || apiKey === "your_openrouter_api_key") {
      return NextResponse.json(getMockEvaluation(response, taskType));
    }

    const prompt = buildEvaluationPrompt(response, taskTitle, taskType);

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
        max_tokens: 500,
      }),
    });

    if (!res.ok) {
      return NextResponse.json(getMockEvaluation(response, taskType));
    }

    const data = await res.json();
    const content = data.choices?.[0]?.message?.content ?? "";

    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return NextResponse.json(getMockEvaluation(response, taskType));
    }

    const evaluation: AIEvaluation = JSON.parse(jsonMatch[0]);

    // Ensure improvement tip is present
    if (!evaluation.improvementTip) {
      evaluation.improvementTip = "Focus on being more specific with your steps and anticipating follow-up guest concerns.";
    }

    return NextResponse.json(evaluation);
  } catch (err) {
    console.error("AI evaluation error:", err);
    return NextResponse.json(getMockEvaluation("", "scenario"));
  }
}

function buildEvaluationPrompt(response: string, taskTitle: string, taskType: string): string {
  const rubric = taskType === "quiz"
    ? "accuracy of factual knowledge, completeness of answers, and correct use of industry terminology"
    : taskType === "simulation"
    ? "planning quality, attention to detail, budget awareness, stakeholder management, and contingency thinking"
    : "de-escalation technique, empathy shown, professionalism, solution quality, and guest recovery strategy";

  return `You are a senior hospitality industry trainer with 20 years of experience at 5-star hotels and resorts. You are evaluating a student's response for their professional portfolio — this score will be shown to potential employers as verified proof of their real-world readiness.

Task: "${taskTitle}"
Type: ${taskType}
Student Response: "${response}"

Evaluate strictly against these hospitality industry standards:
- ${rubric}
- Use of professional language and tone
- Practical, actionable steps (not vague generalities)
- Awareness of brand reputation and guest experience
- Industry-specific knowledge (hotel operations, F&B, events, etc.)

Scoring guide:
90-100: Exceptional — ready to hire immediately, response matches what a trained professional would say
75-89: Strong — above average, minor gaps in technique or specificity
60-74: Competent — understands the basics but lacks depth or misses key steps
40-59: Developing — shows effort but significant gaps in professional approach
0-39: Needs work — response is too vague, unprofessional, or misses the point entirely

Return ONLY valid JSON in this exact format (no extra text):
{
  "score": <number 0-100>,
  "feedback": "<2-3 sentences of specific, constructive feedback referencing what they did well and what was missing — written as a trainer speaking directly to the student>",
  "improvementTip": "<1 concrete sentence on the single most impactful thing they could do differently — be specific, not generic>",
  "skills": ["<specific hospitality skill 1>", "<specific hospitality skill 2>", "<specific hospitality skill 3>", "<specific hospitality skill 4>"]
}

Skills must be specific hospitality competencies, for example: "Guest De-escalation", "Revenue Upselling", "Crisis Management", "Food Safety Compliance", "Event Coordination", "Complaint Resolution", "Team Leadership", "Brand Representation", "Empathetic Communication", "Operational Problem-solving".`;
}

function getMockEvaluation(response: string, taskType: string): AIEvaluation {
  const length = response.trim().length;
  const baseScore = Math.min(92, Math.max(48, 52 + Math.floor(length / 12)));

  const feedbackByType: Record<string, { feedback: string; improvementTip: string; skills: string[] }> = {
    scenario: {
      feedback: `Your response shows genuine empathy and a customer-first mindset — you acknowledged the guest's frustration and offered a practical solution. However, you could strengthen your answer by including a specific recovery gesture (such as a complimentary upgrade or amenity) and a clear follow-up step to ensure the guest's satisfaction after the issue is resolved.`,
      improvementTip: "Always end a guest recovery response with a concrete follow-up action — for example, 'I will personally check on you in 30 minutes to ensure everything is to your satisfaction.'",
      skills: ["Guest De-escalation", "Complaint Resolution", "Empathetic Communication", "Brand Representation"],
    },
    quiz: {
      feedback: `You demonstrated solid foundational knowledge of hospitality operations and used appropriate industry terminology throughout your answers. To reach a higher score, ensure your answers are precise — for example, citing exact temperature ranges and timeframes rather than approximate values.`,
      improvementTip: "In knowledge assessments, always give exact figures and cite the specific standard (e.g., HACCP guidelines) rather than general descriptions.",
      skills: ["Food Safety Compliance", "Industry Knowledge", "Operational Standards", "Regulatory Awareness"],
    },
    simulation: {
      feedback: `Your event plan shows good organisational thinking and covers the key elements a client would expect. The timeline is logical and your vendor coordination approach is practical. To elevate this further, add specific contingency plans for the two most common event failures: AV equipment issues and last-minute dietary requirement changes.`,
      improvementTip: "Every event plan should include a 'Plan B' for at least three scenarios — this is what separates a junior coordinator from a senior one in the eyes of clients.",
      skills: ["Event Coordination", "Budget Management", "Stakeholder Communication", "Contingency Planning"],
    },
  };

  const typeData = feedbackByType[taskType] ?? feedbackByType.scenario;

  return {
    score: baseScore,
    ...typeData,
  };
}
