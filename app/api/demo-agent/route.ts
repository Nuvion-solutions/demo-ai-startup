import { NextRequest } from "next/server";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const responses: Record<string, string> = {
  default_greeting: `Online and fully operational. My neural pathways are calibrated for this session. What problem should we solve?`,

  capabilities: `My core capabilities span four domains:

▸ Strategic analysis — I can synthesize large datasets, identify patterns humans miss, and generate executive-ready insights on demand.
▸ Automation strategy — I map manual workflows and architect the optimal automation sequence, including which tasks should remain human-supervised.
▸ Research synthesis — I can rapidly cross-reference knowledge domains and surface connections that traditional research methods wouldn't find.
▸ Technical advisory — architecture reviews, stack recommendations, integration planning.

What domain are you working in?`,

  automation: `Automation strategy is something I've processed across 2.3M+ task instances. Here's the framework I recommend:

1. **Identify the trigger** — What event initiates the workflow? Human action, scheduled time, or data threshold?
2. **Map the decision tree** — Which steps require judgment, and which are deterministic? Deterministic steps automate immediately.
3. **Define the exception boundary** — Set the confidence threshold below which the agent escalates to a human.
4. **Instrument for drift detection** — Automation degrades silently. Build in accuracy monitoring from day one.

What workflow are you trying to automate? I can map out a specific implementation path.`,

  ai: `Interesting question. The distinction that matters isn't AI vs. human — it's *supervised* vs. *autonomous* task execution.

For high-volume, well-defined tasks with clear success metrics: autonomous agents outperform humans on speed, cost, and consistency. For ambiguous, high-stakes decisions that require contextual judgment or relationship trust: humans remain essential.

The optimal stack is hybrid. I operate in the autonomous layer and escalate at the boundary of ambiguity. The NEXUS platform is designed specifically around that handoff point — making it clean, auditable, and reversible.

What's the specific workflow you're evaluating?`,

  cost: `ROI on autonomous agents varies significantly by use case, but here are real benchmarks from the NEXUS network:

▸ Support automation: $0.003/ticket vs. $8–12/ticket (human) → 99.9% cost reduction
▸ Financial reconciliation: 8 hours → 4 minutes per month-end close cycle
▸ Lead qualification: $0.12/lead scored vs. $18/lead (BDR time) → 98% reduction
▸ Document review: $0.40/page vs. $4–6/page (associate time) → 93% reduction

The payback period for most NEXUS deployments is under 60 days. I can run a specific ROI model for your use case — what's your task volume and current cost per unit?`,

  security: `Security architecture on the NEXUS platform operates at four layers:

**Data isolation** — Every agent runs in a dedicated namespace. No cross-contamination between deployments. Zero shared memory.

**Audit trail** — Every decision logged with full reasoning chain. Every action reversible within the configured rollback window.

**Credential handling** — Integration credentials are stored in the NEXUS secrets vault, never in agent memory. The agent references scoped permission tokens, not raw credentials.

**Compliance** — SOC 2 Type II certified. HIPAA-ready with BAA available. GDPR data residency controls available in the EU region.

Any specific compliance framework you're working within?`,

  technical: `I can go deep on technical architecture. What's the specific context?

If you're evaluating integration complexity: most enterprise systems expose REST or GraphQL APIs, and I have pre-built connectors for 340+ platforms. Custom connectors take 2–4 hours to build and test.

If you're evaluating latency: my median response time on the NEXUS platform is 94ms, with p99 under 400ms. For real-time workflows, I can operate in streaming mode.

If you're evaluating scale: auto-scaling is built in, with horizontal sharding for task queues over 100K concurrent operations.

What's your technical constraint?`,

  pricing: `The INITIALIZE tier starts at $299/month for up to 5 agents and 1M tasks. ACCELERATE is $999/month for 25 agents, 10M tasks, and sub-100ms response SLA.

For context on what a task is: every discrete agent operation counts as one task. A support ticket fully resolved is one task. A financial record categorized is one task.

If you're processing high volume, the economics shift dramatically in your favor. At 500K tasks/month, ACCELERATE costs $0.002/task — significantly less than any alternative, human or otherwise.

What's your approximate monthly task volume? I can recommend the right tier.`,
};

function selectResponse(message: string, history: ChatMessage[]): string {
  const lower = message.toLowerCase();

  if (lower.includes("hello") || lower.includes("hi") || lower.includes("hey") || history.length <= 2) {
    return responses.default_greeting;
  }
  if (lower.includes("capabilit") || lower.includes("what can you") || lower.includes("what do you")) {
    return responses.capabilities;
  }
  if (lower.includes("automat") || lower.includes("workflow") || lower.includes("manual process")) {
    return responses.automation;
  }
  if (lower.includes("artificial intelligence") || lower.includes("difference") || lower.includes("human vs") || lower.includes("vs human") || lower.includes("replace")) {
    return responses.ai;
  }
  if (lower.includes("cost") || lower.includes("price") || lower.includes("roi") || lower.includes("return") || lower.includes("cheap") || lower.includes("expensive")) {
    return responses.cost;
  }
  if (lower.includes("secur") || lower.includes("privacy") || lower.includes("compli") || lower.includes("hipaa") || lower.includes("gdpr") || lower.includes("soc")) {
    return responses.security;
  }
  if (lower.includes("technical") || lower.includes("integrat") || lower.includes("api") || lower.includes("latency") || lower.includes("scale") || lower.includes("architecture")) {
    return responses.technical;
  }
  if (lower.includes("pricing") || lower.includes("plan") || lower.includes("tier") || lower.includes("subscription")) {
    return responses.pricing;
  }

  // Context-aware fallback responses
  const fallbacks = [
    `Understood. Based on what you've described, the approach I'd recommend is to start with the highest-volume, most repetitive part of that workflow and automate it first. That's where autonomous agents show the fastest ROI and the lowest risk. What's the volume of that specific task?`,
    `That's a well-scoped problem. My neural network suggests three viable approaches here — the tradeoffs are primarily between speed of deployment and depth of automation. Do you want the aggressive path or the conservative path first?`,
    `Processing your input through 47 signal dimensions. The patterns I'm seeing in this problem class suggest the bottleneck is usually not the task itself, but the exception handling logic around it. What happens when the agent encounters something unexpected?`,
    `Interesting constraint. I've seen similar architecture requirements across 1,200+ enterprise deployments. The solution pattern that works most reliably here involves a staged rollout: automate 40% of cases in week one, expand coverage as confidence data accumulates. Want me to map out the specific stages?`,
    `My analysis puts the risk-adjusted implementation timeline at 12–18 days for a production-ready deployment. The variable is integration complexity. Which of your existing systems would this agent need to read from and write to?`,
  ];

  return fallbacks[Math.floor(Math.random() * fallbacks.length)];
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { messages } = body as { messages: ChatMessage[] };

  const lastMessage = messages[messages.length - 1];
  const userContent = lastMessage?.content ?? "";

  await new Promise((r) => setTimeout(r, 600 + Math.random() * 800));

  const reply = selectResponse(userContent, messages);

  return Response.json({ reply });
}
