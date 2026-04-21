import { NextRequest } from "next/server";

const messages = [
  (email: string, company: string) =>
    `ACCESS GRANTED — ${company.toUpperCase()}

Welcome to the NEXUS early access program.

Your organization has been queued for white-glove onboarding. A NEXUS integration specialist will reach ${email} within 48 hours to schedule your kickoff call.

What to expect:
▸ 60-minute architecture consultation to map your first automation target
▸ Provisioned NEXUS workspace with 3 agents pre-configured for your industry
▸ 90-day INITIALIZE tier at no charge (valued at $897)
▸ Dedicated Slack channel with your assigned NEXUS engineer

We've analyzed your company's public footprint. Based on your industry profile, we recommend starting with a process automation or data analysis agent — those deliver the fastest measurable ROI for organizations at your stage.

The future is already building itself. You're just getting ahead of it.

— NEXUS Autonomous Onboarding System`,

  (email: string, company: string) =>
    `REQUEST PROCESSED — ${company.toUpperCase()}

${email} has been registered in the NEXUS early access queue.

Your position: PRIORITY — fast-tracked based on company profile match.

NEXUS has pre-analyzed ${company} based on available data signals. We've identified 3 workflow automation opportunities that typically deliver 10x ROI within the first 90 days for organizations with your profile.

These findings will be shared during your onboarding call.

Next step: A calendar invite will arrive at ${email} within 24 hours from your assigned NEXUS implementation engineer.

Early access benefits active on your account:
▸ 3 months ACCELERATE tier — no charge
▸ Custom agent training on your proprietary data
▸ 24/7 dedicated support during first 60 days

— NEXUS Intelligence System`,
];

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { email, company } = body as { email: string; company: string };

  await new Promise((r) => setTimeout(r, 800));

  const idx = Math.floor(Math.random() * messages.length);
  const message = messages[idx](email ?? "your email", company ?? "your company");

  return Response.json({ message, success: true });
}
