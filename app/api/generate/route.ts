import Groq from "groq-sdk";

// Initialize Groq client conditionally to avoid crashes on missing/invalid keys
const isApiKeyPlaceholder = !process.env.GROQ_API_KEY || process.env.GROQ_API_KEY === "your_groq_key";
const groq = !isApiKeyPlaceholder ? new Groq({ apiKey: process.env.GROQ_API_KEY }) : null;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { subject, topics, examDate } = body;

    if (!subject) {
      return Response.json(
        { success: false, error: "Subject is required" },
        { status: 400 }
      );
    }

    let planContent = "";

    if (groq) {
      try {
        const completion = await groq.chat.completions.create({
          messages: [
            {
              role: "system",
              content: "You are a helpful study planner assistant. Generate a clear, structured day-by-day study schedule.",
            },
            {
              role: "user",
              content: `Create a study plan.
Subject: ${subject}
Topics: ${topics || "General topics"}
Exam Date: ${examDate || "No target date"}

Give a day-by-day study schedule leading up to the exam.`,
            },
          ],
          model: "llama-3.3-70b-versatile",
        });

        planContent = completion.choices[0]?.message?.content || "";
      } catch (apiError: any) {
        console.error("Groq API error, generating fallback study plan:", apiError);
        planContent = generateFallbackPlan(subject, topics, examDate, `API Error: ${apiError.message}`);
      }
    } else {
      console.log("No valid Groq API key found (using fallback generator).");
      planContent = generateFallbackPlan(subject, topics, examDate, "API Key is placeholder / not configured.");
    }

    return Response.json({
      success: true,
      plan: planContent,
    });
  } catch (error: any) {
    console.error("API error:", error);
    return Response.json(
      { success: false, error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}

function generateFallbackPlan(subject: string, topics: string, examDate: string, reason: string): string {
  return `### 📚 Study Plan for ${subject}
*(Generated via fallback planner: ${reason})*

**Topics to Cover:** ${topics || "All foundational topics"}
**Target Exam Date:** ${examDate || "Flexible schedule"}

#### 📅 Weekly Schedule
* **Monday / Tuesday (Foundations):** Learn core concepts related to ${subject}.
* **Wednesday / Thursday (Practice):** Solve practice problems and exercises on ${topics || "topics"}.
* **Friday (Review):** Consolidate learning and review summary notes.
* **Weekend (Rest & Flashcards):** Light review and preparation for the upcoming week.`;
}