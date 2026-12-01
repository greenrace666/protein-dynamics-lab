import { generateResponse, GatewayError } from "@lovable.dev/ai-gateway";
import { LAB, MEMBERS, PI, COURSES } from "./site-data";
import { publications } from "./publications";

function siteContext() {
  const people = MEMBERS.map(
    (m) => `- ${m.name} (${m.role}): ${m.project}. Education: ${m.education.join("; ")}`,
  ).join("\n");
  const pubs = publications
    .slice(0, 30)
    .map((p) => `- ${p.year} ${p.title} — ${p.venue} (doi:${p.doi})`)
    .join("\n");
  return `Lab: ${LAB.name}, ${LAB.institute}. Address: ${LAB.address}. Email: ${LAB.email}.
PI: ${PI.name}, ${PI.title}. ${PI.summary}
Career: ${PI.timeline.map((t) => `${t.year} ${t.title} at ${t.place}`).join("; ")}.
Awards: ${PI.awards.join("; ")}. Interests: ${PI.interests.join("; ")}.
Courses (NPTEL): ${COURSES.map((c) => c.title).join("; ")}.
Members:\n${people}
Recent publications:\n${pubs}
Joining: prospective PhD students apply via IIT Kharagpur's regular PhD admission (Department of Chemistry, twice a year, via the ERP admissions portal; requires e.g. CSIR/UGC-NET JRF, GATE or INSPIRE eligibility). Postdocs apply via the IIT KGP Institute Post-Doctoral Fellowship or national schemes (e.g. ANRF N-PDF), after contacting the PI by email. The lab posts no separate openings.`;
}

export async function answerQuestion(input: {
  question: string;
  page: string;
  history: { role: "user" | "assistant"; content: string }[];
}) {
  try {
    const res = await generateResponse({
      model: "openai/gpt-6-astra",
      instructions: `You are the friendly guide of the ${LAB.name} website. Answer briefly (under 150 words), in plain language, using markdown sparingly. Use the site facts below; for general science questions, explain simply and relate to the lab's work. If a fact is not known, say so. Visitor is on page: ${input.page}.\n\n${siteContext()}`,
      input: [
        ...input.history.map((m) => ({ role: m.role, content: m.content })),
        { role: "user" as const, content: input.question },
      ],
    });
    let text = "";
    for (const item of res.output ?? []) {
      if (item.type === "message") {
        for (const c of item.content) if (c.type === "output_text") text += c.text;
      }
    }
    return {
      answer:
        text.replace(/\*\*(.+?)\*\*/g, "$1").replace(/^#+\s*/gm, "") ||
        "Sorry, I couldn't come up with an answer.",
      error: null as string | null,
    };
  } catch (e) {
    console.error("askLab failed", e instanceof GatewayError ? e.code : e);
    return {
      answer: "",
      error: "The assistant is unavailable right now. Please try again in a moment.",
    };
  }
}
