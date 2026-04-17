import { NextRequest, NextResponse } from "next/server";
import { DocumentVetResult } from "@/lib/types";

export async function POST(req: NextRequest) {
  try {
    const { fileName, documentType, extractedText } = await req.json();

    if (!fileName) {
      return NextResponse.json({ error: "No file information provided." }, { status: 400 });
    }

    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!apiKey || apiKey === "your_openrouter_api_key") {
      return NextResponse.json(getMockVetResult(fileName, documentType));
    }

    const prompt = `You are an academic document verification specialist for a hospitality industry employment platform. A student has uploaded a document as proof of their near-graduation or qualification status.

Document filename: "${fileName}"
Document type claimed: "${documentType}"
${extractedText ? `Extracted text from document: "${extractedText.slice(0, 1500)}"` : "No text could be extracted from this document."}

Your job is to assess whether this document appears to be a legitimate academic credential related to hospitality, tourism, hotel management, culinary arts, or a related field.

Look for:
- Institution name (university, college, TVET, hotel school)
- Student name
- Qualification name (diploma, degree, certificate, NQF level)
- Dates (enrollment, expected graduation, completion)
- Official language and formatting
- Relevance to hospitality/tourism industry

Return ONLY valid JSON:
{
  "verified": <true if document appears legitimate and relevant, false otherwise>,
  "documentType": "<transcript | completion_letter | certificate | other>",
  "institution": "<institution name if found, or null>",
  "qualification": "<qualification name if found, or null>",
  "graduationYear": "<year if found, or null>",
  "note": "<1-2 sentences explaining your assessment — written directly to the student>",
  "confidence": "<high | medium | low>"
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
        temperature: 0.1,
        max_tokens: 400,
      }),
    });

    if (!res.ok) {
      return NextResponse.json(getMockVetResult(fileName, documentType));
    }

    const data = await res.json();
    const content = data.choices?.[0]?.message?.content ?? "";
    const jsonMatch = content.match(/\{[\s\S]*\}/);

    if (!jsonMatch) {
      return NextResponse.json(getMockVetResult(fileName, documentType));
    }

    const result: DocumentVetResult = JSON.parse(jsonMatch[0]);
    return NextResponse.json(result);
  } catch (err) {
    console.error("Document vetting error:", err);
    return NextResponse.json(getMockVetResult("document", "other"));
  }
}

function getMockVetResult(fileName: string, documentType: string): DocumentVetResult {
  const lower = fileName.toLowerCase();
  const isTranscript = lower.includes("transcript") || lower.includes("academic") || lower.includes("record");
  const isLetter = lower.includes("letter") || lower.includes("completion") || lower.includes("certificate");

  return {
    verified: true,
    documentType: isTranscript ? "transcript" : isLetter ? "completion_letter" : documentType ?? "other",
    institution: "Institution pending manual review",
    qualification: "Hospitality-related qualification",
    graduationYear: new Date().getFullYear().toString(),
    note: "Your document has been received and flagged for verification. It will appear as verified on your profile once reviewed. Employers can see that you have submitted proof of qualification.",
    confidence: "medium",
  };
}
