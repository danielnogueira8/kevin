/**
 * The Customer Brain Playbook: one folder every CSM and Claude agent asks, every answer shows its source. Lead magnet for the Dec 2026 post (keyword PLAYBOOK), modelled on the Marketing Brain Playbook GIF. The Notion resource holds the same copy.
 */
const report = {
  "slug": "customer-brain-playbook",
  "landingSlug": "customer-brain-playbook",
  "kind": "Free playbook",
  "title": "The Customer Brain Playbook",
  "cardDescription": "One brain that every CSM and every Claude agent on a post-sale team asks, where every answer shows the file it came from and a person approves each file before it goes in.",
  "headline": [
    "One brain for the whole post-sale team,",
    "==every answer shows its source=="
  ],
  "description": "A playbook for building a Customer Brain in Claude: one folder of call notes, account files, product usage, approved customer stories and plays that every CSM and every agent asks. Includes the folder setup, the rules file, the ask-the-brain Skill, first prompts for four askers and the fix-once routine.",
  "lead": "When a CSM, a new hire and two agents each keep their own version of an account, they give four different answers. This playbook puts one brain under all of them, and makes every answer show where it came from.",
  "meta": [
    "Free playbook",
    "5 folders",
    "1 rules file",
    "4 askers"
  ],
  "proof": [
    {
      "label": "Folders",
      "value": "5",
      "detail": "Calls, accounts, usage, proof, plays"
    },
    {
      "label": "Askers",
      "value": "4",
      "detail": "CSMs, new hires and two agents"
    },
    {
      "label": "First version",
      "value": "15 min",
      "detail": "One account, one question"
    }
  ],
  "cover": {
    "src": "/assets/customer_brain_playbook.gif",
    "alt": "The Customer Brain Playbook: call notes, account files, product usage and approved proof feed one brain that a CSM, a new hire, a renewal agent and an onboarding agent all ask, with the source shown on every answer",
    "width": 1080,
    "height": 1350
  },
  "updated": "2026-12-16",
  "sections": [
    {
      "id": "read-this-first",
      "nav": "Read this first",
      "eyebrow": "Read this first",
      "heading": "One brain, ==the same answer for everyone==",
      "blocks": [
        {
          "type": "p",
          "text": "Hey, I'm Kevin Lau. I've spent 16+ years in post-sale, and I built this for my newsletter, The Customer Continuum."
        },
        {
          "type": "p",
          "text": "Ask four people on a post-sale team when an account renews and you can get four answers. The CSM has a date in their notes. The CRM has another. The new hire found a third one in an old deck. And now the agents have their own copy too."
        },
        {
          "type": "p",
          "text": "This playbook puts one brain under all of them. It's a folder of five kinds of files that every person and every Claude agent asks. Two rules keep it honest: every answer shows the file it came from, and a person approves each file before it goes in."
        },
        {
          "type": "quote",
          "text": "Fix once, fixed for all."
        },
        {
          "type": "p",
          "text": "That's the part that pays off. When someone gets a customer fact wrong, you fix the file it came from, and everyone who asks next gets the right answer."
        },
        {
          "type": "callout",
          "tone": "accent",
          "emoji": "📬",
          "title": "Want the thinking behind the build?",
          "body": [
            "Every Thursday I publish The Customer Continuum: playbooks and POVs on adoption, retention, expansion and advocacy. [Subscribe free → kevinkennethlau.substack.com](https://kevinkennethlau.substack.com)"
          ]
        },
        {
          "type": "h3",
          "text": "What's Inside"
        },
        {
          "type": "list",
          "arrow": true,
          "items": [
            "**The 15-minute version**: one account, one question, today",
            "**The folder**: the five kinds of files and where each one goes",
            "**The rules file**: what the brain is allowed to say",
            "**The ask-the-brain Skill**: the file every person and agent uses",
            "**Who asks**: first prompts for a CSM, a new hire, a renewal agent and an onboarding agent",
            "**Fix once, fixed for all**: the routine for wrong answers",
            "**Week one**: what to check, and what usually goes wrong"
          ]
        },
        {
          "type": "callout",
          "tone": "light",
          "emoji": "✍️",
          "title": "A note on the writing.",
          "body": [
            "The setup sections are written in plain, short sentences with one action each. It reads flat on purpose, because a setup step that can be read two ways is a step somebody gets wrong."
          ]
        }
      ]
    },
    {
      "id": "the-15-minute-version",
      "nav": "The 15-minute version",
      "eyebrow": "The 15-minute version",
      "heading": "One account, ==one question==",
      "blocks": [
        {
          "type": "p",
          "text": "Start with one account you know well, so you can tell when an answer is wrong."
        },
        {
          "type": "list",
          "ordered": true,
          "items": [
            "Open Claude and create a Project called **Customer Brain**.",
            "Paste rules.md from Section 4 into the Project instructions.",
            "Write one account file using the template in Section 3. Upload it.",
            "Upload the notes from that account's last two calls.",
            "Upload one week of product usage as a CSV.",
            "Ask: \"What changed on this account since the last call? Name the file for every fact.\"",
            "Check every fact against the file it names. If one is wrong, fix the file, not the answer."
          ]
        },
        {
          "type": "p",
          "text": "If the answer names its files and you can check each fact in under a minute, the brain works. Add the next account."
        }
      ]
    },
    {
      "id": "the-folder",
      "nav": "The folder",
      "eyebrow": "The folder",
      "heading": "Five kinds of files, ==one place==",
      "blocks": [
        {
          "type": "p",
          "text": "You can keep this in a Claude Project, a shared drive folder that Claude can read, or a folder on your machine for Claude Code. The structure is the same."
        },
        {
          "type": "code",
          "label": "Folder",
          "text": "customer-brain/\n  rules.md              what the brain is allowed to say\n  changes.md            every fix, who approved it, when\n  accounts/\n    acme-co.md          owner, renewal date, plan, champion\n    ...\n  calls/\n    acme-co/2026-12-03.md   notes or transcript, one file per call\n  usage/\n    2026-wk49.csv       one row per account per week\n  proof/\n    approved/           stories and quotes customers signed off on\n    drafts/             not cleared to share yet\n  plays/\n    onboarding.md       what first value looks like, by plan\n    renewal.md          what happens at 120, 90 and 30 days\n    stalled.md          what to do when usage drops",
          "pre": true
        },
        {
          "type": "table",
          "head": [
            "Folder",
            "What goes in",
            "Who keeps it current"
          ],
          "rows": [
            [
              "accounts/",
              "One file per account: owner, plan, renewal date, champion, first value, open risks",
              "The CSM who owns the account"
            ],
            [
              "calls/",
              "Notes or transcripts, one file per call, dated",
              "Whoever ran the call, same day"
            ],
            [
              "usage/",
              "One CSV per week from your product data",
              "Ops, every Monday"
            ],
            [
              "proof/approved/",
              "Customer stories and quotes the customer signed off on",
              "Customer marketing"
            ],
            [
              "plays/",
              "What the team does at each stage: onboarding, renewal, stalled accounts",
              "The CS lead"
            ]
          ]
        },
        {
          "type": "h4",
          "text": "The account file template"
        },
        {
          "type": "code",
          "label": "accounts/acme-co.md",
          "text": "# Acme Co\nOwner (CSM): Dana R.\nPlan: Growth, 40 seats\nRenewal date: 2027-03-31\nChampion: Head of Operations (last call 2026-12-03)\nExec sponsor: VP Finance\nWhat they bought it for: one weekly report for the ops team\nFirst value: 3 dashboards live and opened weekly\nOpen risks: champion is changing roles in Q1\nLast updated: 2026-12-10 by Dana R."
        },
        {
          "type": "callout",
          "tone": "warn",
          "emoji": "⚠️",
          "title": "Keep drafts out of the answers.",
          "body": [
            "A customer story that isn't approved yet goes in proof/drafts/. The rules file stops the brain from quoting it, so a new hire never sends a story the customer hasn't cleared."
          ]
        }
      ]
    },
    {
      "id": "the-rules-file",
      "nav": "The rules file",
      "eyebrow": "The rules file",
      "heading": "What the brain is ==allowed to say==",
      "blocks": [
        {
          "type": "p",
          "text": "This file goes into the Project instructions, or at the top of the folder for Claude Code. Every person and every agent reads it before answering."
        },
        {
          "type": "code",
          "label": "rules.md",
          "text": "# rules.md: what the brain is allowed to say\n\n1. Every answer names the file it came from, with the date on that file.\n2. If the answer isn't in a file, say \"That's not in the brain yet.\" Don't guess.\n3. Customer stories come only from proof/approved/. Anything in proof/drafts/ is not cleared to share.\n4. When two files disagree, show both, name both files, and say which one is newer.\n5. Never put one customer's details in an answer about another customer.\n6. Usage numbers come from usage/ only, and say which week they cover.\n7. Answers are for the team. Nothing in this folder goes to a customer without a person reading it first."
        },
        {
          "type": "p",
          "text": "Rule 2 matters most. A brain that says \"that's not in the brain yet\" tells you which file to write next. A brain that guesses teaches people to stop checking."
        }
      ]
    },
    {
      "id": "ask-the-brain-skill",
      "nav": "The ask-the-brain Skill",
      "eyebrow": "The ask-the-brain Skill",
      "heading": "One Skill, ==every asker uses it==",
      "blocks": [
        {
          "type": "p",
          "text": "Save this as a Skill. In Claude, add it under Skills. In Claude Code, save it as .claude/skills/ask-the-brain/SKILL.md inside the folder."
        },
        {
          "type": "code",
          "label": "SKILL.md",
          "text": "---\nname: ask-the-brain\ndescription: Answer any question about a customer account from the Customer Brain folder, with the source file named in every answer. Use when a CSM, a new hire or another agent asks about an account, a customer story, usage or a play.\n---\n\n# Ask the brain\n\nYou answer questions about customers for a post-sale team.\nYou only use the files in this folder.\n\n## Before you answer\n1. Read rules.md.\n2. Find the account folder in accounts/ that matches the question.\n3. Read the account file, the latest call notes in calls/ and the latest week in usage/.\n\n## How to answer\n- Lead with the answer in one or two sentences.\n- Then list the files you used: file name and date.\n- If something is missing, say what's missing and which folder it should be in.\n- If the question is about a customer story, only use proof/approved/.\n\n## When the answer is wrong\nIf the person says the answer is wrong, ask which fact.\nFind the file that fact came from.\nDraft the fix to that file and add a line to changes.md.\nDon't change the file until a person approves the fix."
        },
        {
          "type": "p",
          "text": "Agents use the same Skill. That's what keeps the renewal agent and the CSM on the same answer."
        }
      ]
    },
    {
      "id": "who-asks",
      "nav": "Who asks",
      "eyebrow": "Who asks",
      "heading": "Four askers, ==one answer==",
      "blocks": [
        {
          "type": "p",
          "text": "Each asker gets a first prompt. Copy it, change the account name and run it."
        },
        {
          "type": "card",
          "id": "csm",
          "num": "01",
          "title": "The CSM, before a call",
          "summary": "Walks in with the full history",
          "blocks": [
            {
              "type": "p",
              "text": "**When:** Before every customer call."
            },
            {
              "type": "code",
              "label": "First prompt",
              "text": "Use the ask-the-brain Skill. I have a call with Acme Co in an hour. What changed since the last QBR: usage, tickets, people, open risks? Name the file for every fact. End with the two questions I should ask."
            },
            {
              "type": "p",
              "text": "**What comes back:** A short brief with each fact tied to a file, plus two questions to ask."
            }
          ]
        },
        {
          "type": "card",
          "id": "new-hire",
          "num": "02",
          "title": "The new hire, in week one",
          "summary": "Learns the accounts without asking around",
          "blocks": [
            {
              "type": "p",
              "text": "**When:** Their first two weeks, every day."
            },
            {
              "type": "code",
              "label": "First prompt",
              "text": "Use the ask-the-brain Skill. I'm new. I'm taking over Acme Co. Explain what they bought, what first value looks like for them, who the champion is and what's at risk. Then find one approved customer story from a similar company that I could share."
            },
            {
              "type": "p",
              "text": "**What comes back:** An account overview and one story from proof/approved/, with the file named."
            }
          ]
        },
        {
          "type": "card",
          "id": "renewal-agent",
          "num": "03",
          "title": "The renewal agent",
          "summary": "Checks every renewal at 120 days",
          "blocks": [
            {
              "type": "p",
              "text": "**When:** Every Monday, for accounts renewing in the next 120 days."
            },
            {
              "type": "code",
              "label": "First prompt",
              "text": "Use the ask-the-brain Skill. List every account with a renewal date in the next 120 days. For each one: is the champion still active (last call date), is usage up or down over 4 weeks, and what does plays/renewal.md say to do this week? Name the files."
            },
            {
              "type": "p",
              "text": "**What comes back:** A renewal list with a status and a next step per account, each tied to a file."
            }
          ]
        },
        {
          "type": "card",
          "id": "onboarding-agent",
          "num": "04",
          "title": "The onboarding agent",
          "summary": "Gets new customers to first value",
          "blocks": [
            {
              "type": "p",
              "text": "**When:** Every Monday, for accounts in their first 90 days."
            },
            {
              "type": "code",
              "label": "First prompt",
              "text": "Use the ask-the-brain Skill. For every account in its first 90 days, compare usage with the first value in plays/onboarding.md for their plan. List the ones behind, and draft a nudge for the CSM to review. Name the files."
            },
            {
              "type": "p",
              "text": "**What comes back:** A list of accounts behind on first value, each with a draft nudge for the CSM."
            }
          ]
        }
      ]
    },
    {
      "id": "fix-once",
      "nav": "Fix once, fixed for all",
      "eyebrow": "Fix once, fixed for all",
      "heading": "Fix the file, ==not the answer==",
      "blocks": [
        {
          "type": "p",
          "text": "Wrong answers will happen in week one. Each one shows you a file to fix. Here's the routine."
        },
        {
          "type": "list",
          "ordered": true,
          "items": [
            "Whoever spots the wrong fact says so in the same chat: \"The renewal date is wrong.\"",
            "The brain names the file the fact came from.",
            "It drafts the fix to that file and a line for changes.md.",
            "The owner of that file approves the fix. For accounts, that's the CSM.",
            "The file is updated. Everyone who asks next gets the right answer."
          ]
        },
        {
          "type": "code",
          "label": "changes.md",
          "text": "# changes.md\n2026-12-11 | accounts/acme-co.md | renewal date was 2027-02-28, fixed to 2027-03-31 | found by: renewal agent | approved: Dana R.\n2026-12-12 | plays/onboarding.md | first value for Starter changed from 5 to 3 dashboards | found by: new hire question | approved: CS lead"
        },
        {
          "type": "p",
          "text": "Read changes.md once a week. If the same folder keeps showing up, the process that feeds it is the real problem."
        }
      ]
    },
    {
      "id": "week-one",
      "nav": "Week one",
      "eyebrow": "Week one",
      "heading": "What to ==check==",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Day",
            "Do this",
            "Check"
          ],
          "rows": [
            [
              "Mon",
              "Set up the folder and rules.md. Add 5 accounts you know well.",
              "Every account file has an owner and a date."
            ],
            [
              "Tue",
              "Upload the last two calls and one week of usage for each.",
              "Ask one question per account. Every fact names a file."
            ],
            [
              "Wed",
              "Add proof/approved/ and plays/.",
              "Ask for a customer story. It only quotes approved/."
            ],
            [
              "Thu",
              "Give access to one CSM and one new hire.",
              "They ask 5 questions each. Log any wrong fact."
            ],
            [
              "Fri",
              "Fix every wrong fact at the file. Read changes.md.",
              "The same questions now get the right answer."
            ]
          ]
        },
        {
          "type": "h4",
          "text": "What usually goes wrong"
        },
        {
          "type": "list",
          "arrow": true,
          "items": [
            "**Answers with no file named.** rules.md isn't loaded. Put it in the Project instructions, not in a chat.",
            "**Old call notes win.** Files have no dates. Put the date in every file name.",
            "**A draft story gets quoted.** It's in the wrong folder. Move it to proof/drafts/.",
            "**Nobody updates the account files.** Make the account file part of the CSM's call wrap-up, not a separate task."
          ]
        }
      ]
    },
    {
      "id": "whats-next",
      "nav": "What's next",
      "eyebrow": "What's next",
      "heading": "The next ==build==",
      "blocks": [
        {
          "type": "p",
          "text": "I write about builds like this every Thursday in The Customer Continuum: the frameworks, the agent builds and the post-sale patterns behind them."
        },
        {
          "type": "p",
          "text": "**Subscribe free →** [kevinkennethlau.substack.com](https://kevinkennethlau.substack.com)"
        },
        {
          "type": "p",
          "text": "P.S. If this helped, forward it to one CS leader whose team gave three different renewal dates for the same account this month."
        }
      ]
    }
  ]
};

export default report;
