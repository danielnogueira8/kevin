/**
 * The Claude Code Harness for CS Leaders: CLAUDE.md, Skills, subagents, hooks, a schedule and a log that run a CS leader's Monday prep as drafts. Lead magnet for the Dec 2026 post (keyword HARNESS), modelled on the Claude Ghostwriter GIF. The Notion resource holds the same copy.
 */
const report = {
  "slug": "claude-code-cs-harness",
  "landingSlug": "claude-code-cs-harness",
  "kind": "Free setup guide",
  "title": "The Claude Code Harness for CS Leaders",
  "cardDescription": "A Claude Code setup that does a CS leader's Monday prep before the first meeting: quiet accounts, renewal briefs and CSM notes, all as drafts. It reads everything and sends nothing.",
  "headline": [
    "Your Monday prep, done before 8,",
    "==and nothing sent without you=="
  ],
  "description": "A setup guide for a Claude Code harness that runs a CS leader's Monday prep: CLAUDE.md, three Skills, two subagents, hooks that block any send, a schedule and a log. Every file is included, and the first run takes about 15 minutes.",
  "lead": "Monday prep for a CS leader means pulling the same exports, finding the accounts that went quiet and checking every renewal coming up. This guide hands that to Claude Code, with one rule: it reads everything and sends nothing.",
  "meta": [
    "Free setup guide",
    "8 parts",
    "3 Skills",
    "0 sends"
  ],
  "proof": [
    {
      "label": "Parts",
      "value": "8",
      "detail": "From CLAUDE.md to the log"
    },
    {
      "label": "Sends",
      "value": "0",
      "detail": "Every output is a draft"
    },
    {
      "label": "First run",
      "value": "15 min",
      "detail": "CLAUDE.md plus one Skill"
    }
  ],
  "cover": {
    "src": "/assets/claude_code_cs_harness.gif",
    "alt": "The Claude Code Harness for CS Leaders: eight parts (CLAUDE.md, Skills, subagents, hooks, review folder, log, schedule and files) around Claude Code, with Monday's run, the files, the checks on every job and the CS leader's part",
    "width": 1080,
    "height": 1350
  },
  "updated": "2026-12-16",
  "sections": [
    {
      "id": "read-this-first",
      "nav": "Read this first",
      "eyebrow": "Read this first",
      "heading": "Reads everything, ==sends nothing==",
      "blocks": [
        {
          "type": "p",
          "text": "Hey, I'm Kevin Lau. I've spent 16+ years in post-sale, and I built this for my newsletter, The Customer Continuum."
        },
        {
          "type": "p",
          "text": "Monday prep for a CS leader is the same job every week. Pull the exports. Find the accounts that went quiet. Check every renewal coming up. Tell each CSM what needs them. It's an hour or two before the first meeting, and it's the same steps every time."
        },
        {
          "type": "p",
          "text": "Claude Code can run those steps on a schedule. What makes it usable for customer work is the harness around it: the files and rules that decide what it reads, what it writes and what it's never allowed to do."
        },
        {
          "type": "quote",
          "text": "It reads everything and sends nothing."
        },
        {
          "type": "p",
          "text": "Every output lands as a draft in one folder. A hook stops any step that could reach a customer. And a log records every file it touched, so you can check the work."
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
            "**The 15-minute version**: CLAUDE.md and one Skill, run once by hand",
            "**Before you start**: what to install and the four exports",
            "**The folder**: where everything lives",
            "**The 8 parts**: every file, ready to copy",
            "**The Monday run**: what happens, in order",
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
      "heading": "One Skill, ==run by hand==",
      "blocks": [
        {
          "type": "p",
          "text": "Before you schedule anything, run one job by hand and check it."
        },
        {
          "type": "list",
          "ordered": true,
          "items": [
            "Make a folder called cs-harness with a data/ and a review/ folder inside.",
            "Put crm.csv and usage.csv in data/. Columns are in Section 3.",
            "Save CLAUDE.md from Part 1 in the cs-harness folder.",
            "Save the quiet-accounts Skill from Part 2 as .claude/skills/quiet-accounts/SKILL.md.",
            "Open a terminal in cs-harness and run **claude**.",
            "Type: \"Run the quiet-accounts Skill.\"",
            "Open the file in review/. Check three accounts against usage.csv by hand."
          ]
        },
        {
          "type": "p",
          "text": "If the three accounts match, the rest of the harness is the same pattern with more files."
        }
      ]
    },
    {
      "id": "before-you-start",
      "nav": "Before you start",
      "eyebrow": "Before you start",
      "heading": "What you ==need==",
      "blocks": [
        {
          "type": "list",
          "arrow": true,
          "items": [
            "**Claude Code** installed on the machine that will run the schedule. Follow Anthropic's install steps for your system.",
            "**A Claude plan** that includes Claude Code.",
            "**jq** installed, for the hooks (brew install jq on a Mac).",
            "**Four exports** that land in data/ every Monday before 07:00. Most CRMs and BI tools can schedule an export to a folder."
          ]
        },
        {
          "type": "table",
          "head": [
            "File",
            "Columns",
            "Source"
          ],
          "rows": [
            [
              "crm.csv",
              "account, owner, segment, arr, renewal_date, champion, start_date",
              "CRM"
            ],
            [
              "usage.csv",
              "account, week, active_users, seats_paid",
              "Product data"
            ],
            [
              "tickets.csv",
              "account, opened, priority, status",
              "Support tool"
            ],
            [
              "calls/",
              "one notes file per call, named account-date.md",
              "Call notes or transcripts"
            ]
          ]
        },
        {
          "type": "callout",
          "tone": "warn",
          "emoji": "⚠️",
          "title": "Check with your security team first.",
          "body": [
            "This puts customer data on the machine that runs Claude Code. Ask what your company allows before you export anything, and keep the folder off shared drives."
          ]
        }
      ]
    },
    {
      "id": "the-folder",
      "nav": "The folder",
      "eyebrow": "The folder",
      "heading": "Where ==everything lives==",
      "blocks": [
        {
          "type": "code",
          "label": "Folder",
          "text": "cs-harness/\n  CLAUDE.md                 your accounts, segments and rules\n  data/                     the four exports, replaced every Monday\n    crm.csv                 account, owner, ARR, renewal date, champion\n    usage.csv               account, week, active users, seats paid\n    tickets.csv             account, opened, priority, status\n    calls/                  one notes file per call\n  review/                   every draft lands here, nothing else\n  logs/run.log              every file read and written\n  .claude/\n    settings.json           permissions and hooks\n    hooks/block-sends.sh    stops anything that could reach a customer\n    skills/\n      quiet-accounts/SKILL.md\n      renewal-brief/SKILL.md\n      csm-notes/SKILL.md\n    agents/\n      renewals.md\n      onboarding.md",
          "pre": true
        },
        {
          "type": "p",
          "text": "Two folders matter most. data/ is read-only for Claude. review/ is the only place it can write drafts."
        }
      ]
    },
    {
      "id": "the-8-parts",
      "nav": "The 8 parts",
      "eyebrow": "The 8 parts",
      "heading": "Every file, ==ready to copy==",
      "blocks": [
        {
          "type": "card",
          "id": "claude-md",
          "num": "01",
          "title": "CLAUDE.md",
          "summary": "Your accounts, your segments and the rules it can't break",
          "blocks": [
            {
              "type": "p",
              "text": "Claude Code reads this file at the start of every session. Change the segments and CSM names to yours."
            },
            {
              "type": "code",
              "label": "CLAUDE.md",
              "text": "# CS harness\n\nYou prepare the CS leader's Monday. You read files and write drafts.\nYou never send anything to a customer or to a CSM.\n\n## The team\n- Segments: Enterprise (ARR over 100k), Mid-market, Starter\n- CSMs: Dana (Enterprise), Lee (Mid-market), Sam (Starter)\n- First value: Enterprise, 20 active users by day 60. Mid-market, 10 by day 45. Starter, 3 by day 30.\n\n## Where things are\n- Exports: data/. Replaced every Monday at 06:30.\n- Drafts: review/ only. One file per draft, named by account and date.\n\n## Rules you never break\n1. Read only from data/. Write only to review/ and logs/.\n2. Every number names the file and the column it came from.\n3. If a file is missing or older than 7 days, stop and say which one.\n4. No customer gets an email, a message or a ticket reply from you.\n5. \"Went quiet\" means active users down 30% or more over 4 weeks.\n6. A renewal brief starts at 120 days before the renewal date.\n\n## The Monday run\n1. quiet-accounts\n2. renewal-brief (renewals subagent)\n3. onboarding check (onboarding subagent)\n4. csm-notes\nThen write review/monday-summary.md: five lines, most urgent first."
            }
          ]
        },
        {
          "type": "card",
          "id": "skills",
          "num": "02",
          "title": "Skills",
          "summary": "One per job",
          "blocks": [
            {
              "type": "p",
              "text": "Each Skill is one job with its steps written out. Save each one as .claude/skills/<name>/SKILL.md."
            },
            {
              "type": "code",
              "label": ".claude/skills/quiet-accounts/SKILL.md",
              "text": "---\nname: quiet-accounts\ndescription: Find accounts whose usage dropped over the last 4 weeks and show the numbers behind each one. Use in the Monday run or when asked which accounts went quiet.\n---\n\n# Quiet accounts\n\n1. Read data/usage.csv and data/crm.csv.\n2. For each account, compare active users this week with 4 weeks ago.\n3. Keep accounts down 30% or more.\n4. For each one, add: owner, ARR, renewal date, open tickets from data/tickets.csv.\n5. Sort by ARR, highest first.\n6. Write review/quiet-accounts-<date>.md as a table.\n7. Under the table, list any account you couldn't check and why."
            },
            {
              "type": "code",
              "label": ".claude/skills/renewal-brief/SKILL.md",
              "text": "---\nname: renewal-brief\ndescription: Write a one-page brief for every account renewing in the next 120 days. Use in the Monday run or when asked for renewal briefs.\n---\n\n# Renewal brief\n\nFor each account in data/crm.csv with a renewal date in the next 120 days:\n\n1. Usage: active users vs seats paid, and the 4-week trend.\n2. People: champion, last call date from data/calls/. Flag if over 30 days.\n3. Tickets: open tickets, and any urgent one in the last 90 days.\n4. Risk: high, medium or low, with the one fact that decided it.\n5. Next step for the CSM this week, in one sentence.\n\nWrite one file per account: review/renewal-<account>-<date>.md.\nName the file and column for every fact."
            },
            {
              "type": "code",
              "label": ".claude/skills/csm-notes/SKILL.md",
              "text": "---\nname: csm-notes\ndescription: Draft a short note to each CSM who has an account that needs action this week. Use at the end of the Monday run.\n---\n\n# CSM notes\n\n1. Read this week's files in review/ from quiet-accounts, renewal-brief and the onboarding check.\n2. Group the accounts by CSM, using the owner column in data/crm.csv.\n3. For each CSM, draft one note: the accounts, the reason, the next step.\n4. Keep each note under 120 words.\n5. Save as review/note-<csm>-<date>.md.\nThese are drafts. The CS leader reads and sends them."
            }
          ]
        },
        {
          "type": "card",
          "id": "subagents",
          "num": "03",
          "title": "Subagents",
          "summary": "One for renewals, one for onboarding",
          "blocks": [
            {
              "type": "p",
              "text": "A subagent works in its own context, so renewal work never mixes with onboarding work. Save each one in .claude/agents/."
            },
            {
              "type": "code",
              "label": ".claude/agents/renewals.md",
              "text": "---\nname: renewals\ndescription: Handles renewal work only. Use for renewal briefs and renewal risk questions.\ntools: Read, Write, Glob, Grep\n---\n\nYou work on renewals only. Use the renewal-brief Skill.\nYou read data/ and write to review/.\nIgnore onboarding accounts (first 90 days). The onboarding agent has those.\nIf a renewal account also looks quiet, say so in the brief. Don't write a quiet-accounts file."
            },
            {
              "type": "code",
              "label": ".claude/agents/onboarding.md",
              "text": "---\nname: onboarding\ndescription: Handles accounts in their first 90 days only. Use for onboarding progress and first-value questions.\ntools: Read, Write, Glob, Grep\n---\n\nYou work on accounts in their first 90 days only.\nFirst value for each segment is in CLAUDE.md. Use start_date in data/crm.csv and compare usage with it.\nFor each account behind, write review/onboarding-<account>-<date>.md:\nwhat's missing, since when, and a suggested next step for the CSM."
            }
          ]
        },
        {
          "type": "card",
          "id": "hooks",
          "num": "04",
          "title": "Hooks",
          "summary": "The checks that run before every step",
          "blocks": [
            {
              "type": "p",
              "text": "A hook is a script Claude Code runs before or after a tool. This one reads every shell command before it runs. If the command could send something out, the script exits with code 2 and Claude Code blocks it."
            },
            {
              "type": "code",
              "label": ".claude/hooks/block-sends.sh",
              "text": "#!/bin/bash\n# Blocks any shell command that could send something out.\ncmd=$(jq -r '.tool_input.command')\nif echo \"$cmd\" | grep -Eiq 'curl|wget|sendmail|mail |smtp|slack|webhook|ssh|scp'; then\n  echo \"Blocked: this harness doesn't send anything. Save a draft in review/ instead.\" >&2\n  exit 2\nfi\nexit 0"
            },
            {
              "type": "p",
              "text": "Make it executable: chmod +x .claude/hooks/block-sends.sh"
            }
          ]
        },
        {
          "type": "card",
          "id": "permissions",
          "num": "05",
          "title": "Permissions",
          "summary": "Read anything in the folder, write only drafts",
          "blocks": [
            {
              "type": "p",
              "text": "settings.json holds the permissions and wires up both hooks. Edit rules cover every tool that writes files, so the deny list blocks web access and any change to data/, and the allow list lets it write only to review/ and logs/."
            },
            {
              "type": "code",
              "label": ".claude/settings.json",
              "text": "{\n  \"permissions\": {\n    \"allow\": [\"Read\", \"Glob\", \"Grep\", \"Edit(./review/**)\", \"Edit(./logs/**)\"],\n    \"deny\": [\"WebFetch\", \"WebSearch\", \"Bash(curl:*)\", \"Bash(git push:*)\", \"Edit(./data/**)\"]\n  },\n  \"hooks\": {\n    \"PreToolUse\": [\n      { \"matcher\": \"Bash\",\n        \"hooks\": [{ \"type\": \"command\", \"command\": \"\\\"$CLAUDE_PROJECT_DIR\\\"/.claude/hooks/block-sends.sh\" }] }\n    ],\n    \"PostToolUse\": [\n      { \"matcher\": \"Read|Write|Edit\",\n        \"hooks\": [{ \"type\": \"command\", \"command\": \"jq -r '[now|todate, .tool_name, .tool_input.file_path] | @tsv' >> \\\"$CLAUDE_PROJECT_DIR\\\"/logs/run.log\" }] }\n    ]\n  }\n}"
            }
          ]
        },
        {
          "type": "card",
          "id": "review",
          "num": "06",
          "title": "review/",
          "summary": "Drafts wait for you",
          "blocks": [
            {
              "type": "p",
              "text": "Everything the harness makes lands here: the quiet-accounts table, one brief per renewal, one note per CSM and a five-line summary. You read them, edit them and send what you agree with."
            },
            {
              "type": "p",
              "text": "Empty the folder into an archive/ folder after you've gone through it, so next Monday starts clean."
            }
          ]
        },
        {
          "type": "card",
          "id": "log",
          "num": "07",
          "title": "The log",
          "summary": "Every file it read and wrote",
          "blocks": [
            {
              "type": "p",
              "text": "The PostToolUse hook in settings.json writes one line per file to logs/run.log: the time, the tool and the file. If a number in a brief looks wrong, the log shows which file it read."
            }
          ]
        },
        {
          "type": "card",
          "id": "schedule",
          "num": "08",
          "title": "The schedule",
          "summary": "Monday at 07:00",
          "blocks": [
            {
              "type": "p",
              "text": "claude -p runs Claude Code without the chat window. Put it in cron on a Mac or Linux machine that's on at 07:00. On Windows, use Task Scheduler with the same command."
            },
            {
              "type": "code",
              "label": "crontab -e",
              "text": "# Every Monday at 07:00, after the exports land at 06:30\n0 7 * * 1 cd ~/cs-harness && claude -p \"Run the Monday run in CLAUDE.md.\" --allowedTools \"Read,Write,Edit,Glob,Grep\" >> logs/cron.log 2>&1"
            }
          ]
        }
      ]
    },
    {
      "id": "the-monday-run",
      "nav": "The Monday run",
      "eyebrow": "The Monday run",
      "heading": "What happens, ==in order==",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Time",
            "Step",
            "Lands in"
          ],
          "rows": [
            [
              "06:30",
              "The four exports land in data/",
              "data/"
            ],
            [
              "07:00",
              "Cron starts Claude Code. It reads CLAUDE.md.",
              "logs/run.log"
            ],
            [
              "07:05",
              "quiet-accounts: accounts down 30%+ over 4 weeks",
              "review/quiet-accounts-<date>.md"
            ],
            [
              "07:15",
              "renewals subagent: one brief per renewal in 120 days",
              "review/renewal-<account>-<date>.md"
            ],
            [
              "07:30",
              "onboarding subagent: accounts behind on first value",
              "review/onboarding-<account>-<date>.md"
            ],
            [
              "07:40",
              "csm-notes: one draft note per CSM",
              "review/note-<csm>-<date>.md"
            ],
            [
              "07:45",
              "Five-line summary, most urgent first",
              "review/monday-summary.md"
            ]
          ]
        },
        {
          "type": "p",
          "text": "Times are rough. Your first run will be slower while you fix the exports."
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
              "Run quiet-accounts by hand.",
              "Three accounts match usage.csv."
            ],
            [
              "Tue",
              "Add renewal-brief and the renewals subagent. Run it.",
              "Every fact names a file and a column."
            ],
            [
              "Wed",
              "Add the hooks and settings.json. Ask it to email a customer.",
              "The hook blocks it and the message says why."
            ],
            [
              "Thu",
              "Add csm-notes. Run the full Monday run by hand.",
              "review/ has the summary and one note per CSM."
            ],
            [
              "Fri",
              "Turn on the schedule. Read logs/run.log.",
              "Every file in the log is one you expected."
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
            "**Stale exports.** The run uses last week's files. Rule 3 in CLAUDE.md makes it stop and say so. Fix the export schedule.",
            "**Column names don't match.** The Skills expect the columns in Section 3. Rename in the export, not in the Skills.",
            "**Too many briefs.** If 40 accounts renew in 120 days, start with Enterprise only and add segments later.",
            "**review/ fills up.** If drafts sit unread for a week, run fewer jobs until reading them fits your Monday."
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
          "text": "P.S. If this helped, forward it to one CS leader who spends Monday morning rebuilding the same renewal list."
        }
      ]
    }
  ]
};

export default report;
