import LeadMagnetGate from "../../components/LeadMagnetGate";

export const metadata = {
  title: "The Claude Code Harness for CS Leaders — Kevin Lau",
  description:
    "A Claude Code setup that does a CS leader's Monday prep before the first meeting: quiet accounts, renewal briefs and CSM notes, all as drafts. Every file included, free.",
};

const resource = {
  "slug": "claude-code-cs-harness",
  "eyebrow": "Free access",
  "title": "The Claude Code Harness for CS Leaders",
  "subtitle": "Monday prep for a CS leader is the same job every week: pull the exports, find the accounts that went quiet, check every renewal coming up. So I built a Claude Code setup for my newsletter, The Customer Continuum, that does it before the first meeting. It reads everything and sends nothing.",
  "bullets": [
    "CLAUDE.md: your accounts, your segments and the rules it can't break.",
    "3 Skills: quiet accounts, renewal briefs at 120 days, and draft notes for each CSM.",
    "2 subagents: one for renewals and one for onboarding, so the work never mixes.",
    "Hooks and permissions: a script that blocks any step that could reach a customer, and a log of every file it read.",
    "The schedule: one line that runs it every Monday at 07:00."
  ],
  "description": "Every output lands as a draft in one folder for you to read. The guide has every file ready to copy, and the first run takes about 15 minutes.",
  "format": "Setup guide",
  "coverEmoji": "🛠️",
  "coverImage": "/assets/claude_code_cs_harness.gif",
  "coverImageAlt": "The Claude Code Harness for CS Leaders: eight parts (CLAUDE.md, Skills, subagents, hooks, review folder, log, schedule and files) around Claude Code, with Monday's run, the files, the checks on every job and the CS leader's part",
  "coverAspectRatio": "1080 / 1350",
  "downloadUrl": "/guides/claude-code-cs-harness"
};

export default function Page() {
  return <LeadMagnetGate resource={resource} />;
}
