import LeadMagnetGate from "../../components/LeadMagnetGate";

export const metadata = {
  title: "The Customer Brain Playbook — Kevin Lau",
  description:
    "One brain that every CSM and every Claude agent on a post-sale team asks, where every answer shows its source. Folder setup, rules file, Skill and first prompts, free.",
};

const resource = {
  "slug": "customer-brain-playbook",
  "eyebrow": "Free access",
  "title": "The Customer Brain Playbook",
  "subtitle": "When a CSM, a new hire and two agents each keep their own version of an account, they give four different answers. So I built one Customer Brain for my newsletter, The Customer Continuum: one folder every person and every Claude agent asks, where every answer shows the file it came from.",
  "bullets": [
    "The folder: call notes, account files, product usage, approved customer stories and plays, and where each one goes.",
    "The rules file: what the brain is allowed to say, including \"that's not in the brain yet\" instead of a guess.",
    "The ask-the-brain Skill: the one file every CSM and every agent uses, so they all get the same answer.",
    "4 first prompts: for a CSM before a call, a new hire in week one, a renewal agent and an onboarding agent.",
    "Fix once, fixed for all: the routine that turns every wrong answer into a fixed file."
  ],
  "description": "Every answer names the file it came from, and a person approves each file before it goes in. The first version runs on one account in about 15 minutes.",
  "format": "Playbook",
  "coverEmoji": "🧠",
  "coverImage": "/assets/customer_brain_playbook.gif",
  "coverImageAlt": "The Customer Brain Playbook: call notes, account files, product usage and approved proof feed one brain that a CSM, a new hire, a renewal agent and an onboarding agent all ask, with the source shown on every answer",
  "coverAspectRatio": "1080 / 1350",
  "downloadUrl": "/guides/customer-brain-playbook"
};

export default function Page() {
  return <LeadMagnetGate resource={resource} />;
}
