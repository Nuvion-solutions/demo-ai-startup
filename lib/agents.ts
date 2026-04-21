export type AgentType = "Automation" | "Research" | "Creative" | "Analysis" | "Operations" | "Compliance";

export interface Agent {
  id: string;
  slug: string;
  name: string;
  type: AgentType;
  industry: string;
  tagline: string;
  description: string;
  tasksCompleted: number;
  successRate: number;
  avgResponseMs: number;
  uptime: number;
  activeDeployments: number;
  capabilities: string[];
  integrations: string[];
  systemStats: {
    memoryFootprint: string;
    parallelThreads: number;
    contextWindow: string;
    trainingDataSize: string;
  };
  useCases: string[];
  relatedAgents: string[];
}

export const agents: Agent[] = [
  {
    id: "herald-7",
    slug: "herald-7",
    name: "HERALD-7",
    type: "Automation",
    industry: "E-Commerce",
    tagline: "Order intelligence at enterprise scale",
    description:
      "HERALD-7 is a full-stack e-commerce operations agent that monitors order pipelines, resolves customer support tickets autonomously, detects fraud patterns in real time, and proactively communicates with customers across every channel. Trained on 340M retail transactions.",
    tasksCompleted: 8_420_193,
    successRate: 99.2,
    avgResponseMs: 94,
    uptime: 99.98,
    activeDeployments: 847,
    capabilities: [
      "Autonomous order status resolution without human escalation",
      "Real-time fraud detection with 99.6% precision",
      "Multi-channel customer communication (email, SMS, chat)",
      "Return and refund processing with policy enforcement",
      "Inventory shortage prediction and supplier notification",
      "Post-purchase experience orchestration",
      "Chargeback dispute filing and documentation",
      "Customer lifetime value scoring and retention triggers",
    ],
    integrations: [
      "Shopify",
      "WooCommerce",
      "Magento",
      "Stripe",
      "Klaviyo",
      "Gorgias",
      "ShipBob",
      "FedEx API",
    ],
    systemStats: {
      memoryFootprint: "2.1 GB",
      parallelThreads: 512,
      contextWindow: "128K tokens",
      trainingDataSize: "340M transactions",
    },
    useCases: [
      "Handle 10,000+ daily support tickets without human agents",
      "Reduce order-related WISMO contacts by 87%",
      "Automate return approvals for orders under $150",
    ],
    relatedAgents: ["synthesizer-3", "oracle-12"],
  },
  {
    id: "caduceus-4",
    slug: "caduceus-4",
    name: "CADUCEUS-4",
    type: "Operations",
    industry: "Healthcare",
    tagline: "Patient engagement without the overhead",
    description:
      "CADUCEUS-4 handles the full patient communication lifecycle — from initial appointment booking through post-visit follow-up, medication reminders, and care gap closure. HIPAA-compliant by design, with zero PHI stored externally.",
    tasksCompleted: 3_102_887,
    successRate: 98.7,
    avgResponseMs: 142,
    uptime: 99.95,
    activeDeployments: 312,
    capabilities: [
      "Natural-language appointment booking via voice, SMS, and web",
      "Insurance eligibility verification before scheduling",
      "Pre-visit intake form collection and EMR pre-fill",
      "Post-visit care instruction delivery and comprehension check",
      "Medication adherence reminders with escalation logic",
      "No-show prediction and proactive rescheduling",
      "Care gap identification from claims data",
      "Referral coordination and specialist handoff",
    ],
    integrations: [
      "Epic",
      "Athenahealth",
      "Cerner",
      "Twilio",
      "Availity",
      "Zocdoc API",
      "Google Calendar",
      "Stripe (copay)",
    ],
    systemStats: {
      memoryFootprint: "1.8 GB",
      parallelThreads: 256,
      contextWindow: "64K tokens",
      trainingDataSize: "89M patient interactions",
    },
    useCases: [
      "Reduce no-show rates by up to 43% with predictive reminders",
      "Automate 70% of inbound scheduling calls",
      "Close 2.4x more preventive care gaps per quarter",
    ],
    relatedAgents: ["herald-7", "ledger-9"],
  },
  {
    id: "ledger-9",
    slug: "ledger-9",
    name: "LEDGER-9",
    type: "Analysis",
    industry: "Finance",
    tagline: "Every dollar tracked. Every anomaly caught.",
    description:
      "LEDGER-9 is a financial intelligence agent that ingests transaction streams, classifies expenses against policy in real time, generates board-ready reports, and flags anomalies before they become audit findings. Built for finance teams that refuse to spend 40 hours a month on manual reconciliation.",
    tasksCompleted: 14_839_002,
    successRate: 99.8,
    avgResponseMs: 61,
    uptime: 99.99,
    activeDeployments: 1_204,
    capabilities: [
      "Real-time expense categorization against policy rules",
      "Automated GL coding with 99.8% accuracy",
      "Anomaly detection across 47 fraud signal dimensions",
      "Board-level financial report generation (PDF + Slides)",
      "Budget vs. actuals variance analysis with root cause",
      "Vendor duplicate payment detection",
      "Cash flow forecasting with 92-day horizon",
      "Audit trail generation with full provenance",
    ],
    integrations: [
      "QuickBooks",
      "NetSuite",
      "Xero",
      "Expensify",
      "Concur",
      "Brex",
      "Plaid",
      "Salesforce",
    ],
    systemStats: {
      memoryFootprint: "3.4 GB",
      parallelThreads: 1024,
      contextWindow: "256K tokens",
      trainingDataSize: "2.1B financial records",
    },
    useCases: [
      "Month-end close in 2 days instead of 10",
      "Catch duplicate charges averaging $14K/month per company",
      "Auto-generate investor reporting packages on demand",
    ],
    relatedAgents: ["oracle-12", "vector-5"],
  },
  {
    id: "vector-5",
    slug: "vector-5",
    name: "VECTOR-5",
    type: "Operations",
    industry: "Logistics",
    tagline: "Every shipment. Optimal path. Always.",
    description:
      "VECTOR-5 is a logistics intelligence agent that tracks global shipment networks, predicts delay cascades before they materialize, dynamically reroutes around disruptions, and keeps every stakeholder informed without manual coordination.",
    tasksCompleted: 22_194_441,
    successRate: 97.9,
    avgResponseMs: 38,
    uptime: 99.97,
    activeDeployments: 2_108,
    capabilities: [
      "Real-time tracking aggregation across 340+ carrier APIs",
      "Delay cascade prediction 18–72 hours in advance",
      "Dynamic multi-modal rerouting (air/sea/road/rail)",
      "Customs documentation preparation and HS code assignment",
      "Carrier rate benchmarking and contract compliance audit",
      "Proof of delivery validation with image analysis",
      "Cold chain temperature excursion alerting",
      "Automated claims filing for lost/damaged shipments",
    ],
    integrations: [
      "FedEx",
      "UPS",
      "DHL",
      "Flexport",
      "project44",
      "SAP TM",
      "Oracle WMS",
      "Stripe",
    ],
    systemStats: {
      memoryFootprint: "4.2 GB",
      parallelThreads: 2048,
      contextWindow: "128K tokens",
      trainingDataSize: "890M shipment records",
    },
    useCases: [
      "Reduce customer-impacting delays by 34% with predictive rerouting",
      "Cut carrier invoice disputes from weeks to hours",
      "Automate 100% of routine carrier check-in communications",
    ],
    relatedAgents: ["herald-7", "ledger-9"],
  },
  {
    id: "oracle-12",
    slug: "oracle-12",
    name: "ORACLE-12",
    type: "Research",
    industry: "Real Estate",
    tagline: "Every lead qualified. Every property matched.",
    description:
      "ORACLE-12 is a real estate intelligence agent that scores and qualifies inbound leads, matches prospects to inventory using 200+ compatibility signals, nurtures long-cycle buyers autonomously, and arms agents with deal-closing intelligence before every showing.",
    tasksCompleted: 5_672_019,
    successRate: 98.4,
    avgResponseMs: 118,
    uptime: 99.94,
    activeDeployments: 689,
    capabilities: [
      "Lead qualification scoring across 47 behavioral and demographic signals",
      "Property matching using 200+ buyer preference signals",
      "Automated multi-touch nurture sequences over 12–18 month cycles",
      "Pre-showing brief generation with objection handling playbooks",
      "Comparative market analysis (CMA) report generation",
      "MLS data monitoring with instant match alerts",
      "Seller motivation profiling from public records",
      "Deal velocity prediction and close-date forecasting",
    ],
    integrations: [
      "Salesforce",
      "HubSpot",
      "Follow Up Boss",
      "Zillow API",
      "MLS Direct",
      "DocuSign",
      "Calendly",
      "Twilio",
    ],
    systemStats: {
      memoryFootprint: "2.7 GB",
      parallelThreads: 384,
      contextWindow: "128K tokens",
      trainingDataSize: "45M property transactions",
    },
    useCases: [
      "Qualify 3x more leads with the same headcount",
      "Reduce time-to-first-showing by 58% with automated nurture",
      "Increase agent close rate with pre-showing intelligence briefs",
    ],
    relatedAgents: ["synthesizer-3", "herald-7"],
  },
  {
    id: "lex-2",
    slug: "lex-2",
    name: "LEX-2",
    type: "Compliance",
    industry: "Legal",
    tagline: "Intake handled. Documents reviewed. Billed correctly.",
    description:
      "LEX-2 is a legal operations agent that manages the full client intake pipeline, reviews documents for risk, extracts key obligations from contracts, and ensures nothing falls through the cracks on a matter. Designed for firms that bill by the hour and can't afford administrative leakage.",
    tasksCompleted: 1_849_334,
    successRate: 99.1,
    avgResponseMs: 207,
    uptime: 99.91,
    activeDeployments: 234,
    capabilities: [
      "Conflict-of-interest check across full client and matter database",
      "Client intake questionnaire delivery and response processing",
      "Contract review with obligation extraction and risk flagging",
      "Deadline and statute of limitations tracking with calendar sync",
      "Time entry suggestion from activity logs (reduces write-offs)",
      "Deposition preparation: summary, key facts, suggested questions",
      "Document production review with privilege logging",
      "Billing guideline compliance check before invoice submission",
    ],
    integrations: [
      "Clio",
      "MyCase",
      "iManage",
      "NetDocuments",
      "LexisNexis",
      "Westlaw",
      "DocuSign",
      "QuickBooks",
    ],
    systemStats: {
      memoryFootprint: "3.1 GB",
      parallelThreads: 256,
      contextWindow: "256K tokens",
      trainingDataSize: "12M legal documents",
    },
    useCases: [
      "Reduce intake-to-engagement letter time from 4 days to 4 hours",
      "Catch billing guideline violations before client disputes",
      "Review 200-page contracts in 8 minutes, not 8 hours",
    ],
    relatedAgents: ["oracle-12", "ledger-9"],
  },
];

export function getAgentBySlug(slug: string): Agent | undefined {
  return agents.find((a) => a.slug === slug);
}

export function getRelatedAgents(agent: Agent): Agent[] {
  return agent.relatedAgents
    .map((slug) => agents.find((a) => a.slug === slug))
    .filter((a): a is Agent => a !== undefined);
}

export function formatNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toString();
}
