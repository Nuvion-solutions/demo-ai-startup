import { NextRequest } from "next/server";

const AGENT_NAMES = [
  "AXIOM", "HERALD", "ORACLE", "VECTOR", "NEXUS", "SIGMA", "ATLAS", "CIPHER",
  "FORGE", "PRISM", "SPECTER", "TITAN", "VORTEX", "AEGIS", "CORTEX", "DELTA",
  "EPOCH", "FLUX", "GENESIS", "HYDRA",
];

const AGENT_TYPES: Record<string, string> = {
  automation: "Automation Agent",
  "customer-support": "Support Resolution Agent",
  "data-analysis": "Intelligence Analysis Agent",
  monitoring: "Sentinel Monitoring Agent",
  research: "Deep Research Agent",
  compliance: "Compliance Enforcement Agent",
  sales: "Revenue Acceleration Agent",
  operations: "Operations Orchestration Agent",
};

interface AgentSpec {
  agentName: string;
  agentType: string;
  coreFunctions: string[];
  integrations: string[];
  estimatedDeployTime: string;
  taskCapacity: string;
  successRate: string;
  systemPromptPreview: string;
  deploymentCode: string;
}

function buildMockSpec(description: string, useCase: string, industry: string): AgentSpec {
  const baseName = AGENT_NAMES[Math.floor(Math.random() * AGENT_NAMES.length)];
  const number = Math.floor(Math.random() * 15) + 1;
  const agentName = `${baseName}-${number}`;
  const agentType = AGENT_TYPES[useCase] ?? "Autonomous Intelligence Agent";

  const lowerDesc = description.toLowerCase();
  const isEcomm = industry === "ecommerce" || lowerDesc.includes("order") || lowerDesc.includes("shopify");
  const isFinance = industry === "finance" || lowerDesc.includes("invoice") || lowerDesc.includes("payment");
  const isHealth = industry === "healthcare" || lowerDesc.includes("patient") || lowerDesc.includes("appointment");
  const isLegal = industry === "legal" || lowerDesc.includes("contract") || lowerDesc.includes("document");
  const isLogistics = industry === "logistics" || lowerDesc.includes("shipment") || lowerDesc.includes("route");

  const coreFunctionSets: Record<string, string[]> = {
    ecommerce: [
      `Real-time monitoring of order pipeline with configurable threshold alerts`,
      `Multi-signal fraud scoring: velocity, device fingerprint, address mismatch, BIN lookup`,
      `Automated customer communication via Shopify Flow + Klaviyo integration`,
      `Order quarantine with reversible hold mechanism and audit trail`,
      `Escalation routing to human agents for edge cases above confidence threshold`,
      `Post-resolution analytics: false positive tracking and model drift detection`,
    ],
    finance: [
      `Continuous ingestion of transaction streams from connected payment processors`,
      `Policy-aware GL coding with 99.8% accuracy across 340+ expense categories`,
      `Anomaly detection using isolation forest + threshold-based rule engine`,
      `Auto-generation of board-ready financial summaries in PDF/PPTX`,
      `Duplicate payment detection with vendor name normalization`,
      `Cash flow projection using 90-day rolling ARIMA model`,
    ],
    healthcare: [
      `Natural-language appointment intake via SMS, web chat, and voice (Twilio)`,
      `Real-time insurance eligibility verification before slot confirmation`,
      `Pre-visit intake form delivery and EMR pre-fill via HL7 FHIR`,
      `Post-visit follow-up with condition-specific care instruction templates`,
      `No-show prediction with 4-day horizon and automated rescheduling trigger`,
      `Care gap closure: identify patients overdue for preventive care from claims data`,
    ],
    legal: [
      `Conflict-of-interest screening against full matter and client registry`,
      `Contract review with obligation extraction, deadline parsing, and risk scoring`,
      `Statute of limitations tracking with proactive calendar sync and alerts`,
      `Time entry suggestion from docketed activity logs — reduces write-offs by 34%`,
      `Document privilege review and logging for production sets`,
      `Billing guideline compliance check before invoice submission`,
    ],
    logistics: [
      `Real-time tracking aggregation from carrier APIs with unified event stream`,
      `Delay cascade prediction using port congestion data + weather overlays`,
      `Dynamic rerouting: multi-modal optimization across air, sea, road, rail`,
      `Customs documentation preparation and automated HS code classification`,
      `Carrier SLA compliance monitoring with auto-escalation on breach`,
      `Proof of delivery validation with image analysis and signature verification`,
    ],
  };

  const industryKey = isEcomm ? "ecommerce" : isFinance ? "finance" : isHealth ? "healthcare" : isLegal ? "legal" : isLogistics ? "logistics" : "ecommerce";

  const coreFunctions = coreFunctionSets[industryKey] ?? coreFunctionSets["ecommerce"];

  const integrationSets: Record<string, string[]> = {
    ecommerce: ["Shopify", "Stripe", "Klaviyo", "Gorgias", "ShipBob", "Slack", "PagerDuty"],
    finance: ["QuickBooks", "NetSuite", "Plaid", "Brex", "Salesforce", "Slack", "Google Sheets"],
    healthcare: ["Epic EMR", "Twilio", "Availity", "Calendly", "Stripe (copay)", "Slack"],
    legal: ["Clio", "iManage", "LexisNexis", "DocuSign", "Outlook", "QuickBooks"],
    logistics: ["FedEx API", "UPS API", "project44", "Flexport", "SAP TM", "Slack", "PagerDuty"],
  };

  const integrations = integrationSets[industryKey] ?? integrationSets["ecommerce"];

  const successRates = ["97.4%", "98.1%", "98.8%", "99.2%", "99.6%"];
  const successRate = successRates[Math.floor(Math.random() * successRates.length)];
  const deployTimes = ["4 minutes", "6 minutes", "8 minutes", "11 minutes"];
  const deployTime = deployTimes[Math.floor(Math.random() * deployTimes.length)];
  const capacities = ["500K tasks/month", "1.2M tasks/month", "3M tasks/month", "8M tasks/month"];
  const capacity = capacities[Math.floor(Math.random() * capacities.length)];

  const systemPromptPreviews: Record<string, string> = {
    ecommerce: `You are ${agentName}, an autonomous e-commerce operations agent deployed on the NEXUS platform. Your primary directive is to protect order integrity, maximize customer satisfaction, and minimize revenue leakage. You operate with full write access to the order management system and customer communication channels. Your decisions are logged, auditable, and reversible. When confidence falls below 0.72, escalate to the human queue rather than acting unilaterally...`,
    finance: `You are ${agentName}, a financial intelligence agent built to eliminate manual finance work. You process transaction streams in real time, enforce company expense policy without exception, and surface insights that would take a human analyst days to find. You have read access to all financial systems and write access to flagging, categorization, and report generation. Your outputs are board-ready by default...`,
    healthcare: `You are ${agentName}, a patient engagement agent operating within a HIPAA-compliant runtime. You never store PHI externally. You communicate with empathy and precision. Your goal is to reduce administrative friction for clinical staff while improving patient experience at every touchpoint. You escalate to human staff when clinical judgment is required, and only clinical judgment...`,
    legal: `You are ${agentName}, a legal operations agent built for law firms that cannot afford administrative leakage. You understand legal billing guidelines, conflict rules, and document privilege. You never provide legal advice — you optimize the operational machinery that allows attorneys to do their best work. Everything you do is logged and can be reversed or overridden...`,
    logistics: `You are ${agentName}, a logistics intelligence agent with access to global carrier APIs and real-time disruption feeds. Your job is to keep freight moving and stakeholders informed. You have authority to trigger rerouting within pre-approved carrier and modal options. You escalate decisions involving >$10K cost impact or cross-border compliance questions to the human logistics team...`,
  };

  const systemPromptPreview = systemPromptPreviews[industryKey];

  const deploymentCode = `#!/bin/bash
# NEXUS Agent Deployment — ${agentName}
# Generated: ${new Date().toISOString()}

nexus agent deploy \\
  --name "${agentName.toLowerCase()}" \\
  --type "${useCase}" \\
  --industry "${industry}" \\
  --region us-east-1,eu-west-1 \\
  --scale auto \\
  --max-concurrency 512 \\
  --integrations ${integrations.slice(0, 3).map(i => i.toLowerCase().replace(/\s+/g, "-")).join(",")} \\
  --alert-channel slack:#agent-ops \\
  --audit-log enabled \\
  --rollback-window 24h

# Verify deployment
nexus agent status ${agentName.toLowerCase()} --watch

# Expected output:
# ✓ ${agentName} — ACTIVE
# ✓ Endpoint: https://nexus.io/agents/${agentName.toLowerCase()}
# ✓ Health: 100% — All systems nominal`;

  return {
    agentName,
    agentType,
    coreFunctions,
    integrations,
    estimatedDeployTime: deployTime,
    taskCapacity: capacity,
    successRate,
    systemPromptPreview,
    deploymentCode,
  };
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { description, useCase, industry } = body as {
    description: string;
    useCase: string;
    industry: string;
  };

  await new Promise((r) => setTimeout(r, 3800));

  const spec = buildMockSpec(description, useCase, industry);

  return Response.json({ spec });
}
