import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") {
    return Response.json({ error: "Method not allowed" }, { status: 405, headers: corsHeaders });
  }

  const apiKey = Deno.env.get("OPENAI_API_KEY");
  if (!apiKey) return Response.json({ error: "AI service is not configured" }, { status: 503, headers: corsHeaders });

  try {
    const body = await req.json();
    const question = typeof body.question === "string" ? body.question.trim() : "";
    if (!question || question.length > 1500) {
      return Response.json({ error: "Question must contain 1–1500 characters" }, { status: 400, headers: corsHeaders });
    }
    const subject = typeof body.subject === "string" ? body.subject.slice(0, 40) : "NEET";
    const chapter = typeof body.chapter === "string" ? body.chapter.slice(0, 100) : "";
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { "Authorization": `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        instructions: "You are a careful NEET (NCERT/NCERT-aligned) science study assistant. Answer formula questions clearly. State the formula, define every symbol, mention SI units, assumptions and a short derivation or example when useful. Distinguish exact NCERT content from supplementary explanation. If uncertain, say so; never invent a formula.",
        input: `Subject: ${subject}\nChapter: ${chapter || "Not specified"}\nStudent question: ${question}`,
        max_output_tokens: 700,
      }),
    });
    const data = await response.json();
    if (!response.ok) {
      console.error("OpenAI response error", response.status, data?.error?.type || "unknown");
      return Response.json({ error: "AI provider request failed" }, { status: 502, headers: corsHeaders });
    }
    const answer = (data.output || []).flatMap((item: any) => item.content || [])
      .filter((item: any) => item.type === "output_text")
      .map((item: any) => item.text).join("\n").trim();
    if (!answer) return Response.json({ error: "AI returned an empty answer" }, { status: 502, headers: corsHeaders });
    return Response.json({ answer }, { headers: corsHeaders });
  } catch (error) {
    console.error("ask-formula error", error instanceof Error ? error.message : "unknown");
    return Response.json({ error: "Invalid request or temporary server error" }, { status: 400, headers: corsHeaders });
  }
});
