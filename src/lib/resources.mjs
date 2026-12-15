// Resources manifest: single source of truth for /resources hub and
// chapter slides rows. Used by: resources.test.mjs, scripts/validate-resources.mjs,
// src/components/ResourcesBody.astro, src/components/ChapterDetailBody.astro.
// Files land in public/decks/ via scripts/sync-decks.mjs (local, then commit).
import fs from "node:fs";
import path from "node:path";

/** @typedef {{ lang: "en"|"my", format: "html"|"pdf", href: string }} ResourceFile */
/** @typedef {{ id: string, title: {en:string,my:string}, category: "chapters"|"ops"|"topics"|"guides", desc: {en:string,my:string}, files: ResourceFile[] }} ResourceEntry */

const langFiles = (base, langs, formats) =>
  langs.flatMap((lang) =>
    formats.map((format) => ({
      lang,
      format,
      href: `/decks/${base}${lang === "my" ? "-my" : ""}.${format}`,
    })),
  );

// Chapter decks: id chapter-N, EN+MY × html+pdf.
const CHAPTERS = [
  [
    "0",
    "Pre-class Setup",
    "မတိုင်မီ ပြင်ဆင်မှု",
    "Install the vibe stack, verify your machine, and get your first AI pair session running.",
    "Vibe stack တပ်ဆင်ခြင်း၊ စက်ကို စစ်ဆေးခြင်းနှင့် AI အတွဲဖေားပထမဆုံးအကြိမ် စတင်ခြင်း။",
  ],
  [
    "1",
    "Foundation + Mental Model",
    "အခြေခံနှင့် စိတ်ဓာတ်ပုံစံ",
    "How AI-paired coding works: prompts, context, and the human-in-the-loop mental model.",
    "AI နှင့်တွဲကုဒ်ရေးခြင်း မည်သို့အလုပ်လုပ်သလဲ — prompt၊ context နှင့် human-in-the-loop စိတ်ဓာတ်ပုံစံ။",
  ],
  [
    "2",
    "Claude Code Deep Dive",
    "Claude Code အနက်ရှိုင်းဆုံးလေ့လာမှု",
    "Claude Code internals: skills, agents, hooks, MCP, and safe workflow patterns.",
    "Claude Code အတွင်းပိုင်း — skills၊ agents၊ hooks၊ MCP နှင့်လုံခြုံသော workflow ပုံစံများ။",
  ],
  [
    "3",
    "Team Formation + Project Kickoff",
    "အဖွဲ့ဖွဲ့စည်းခြင်းနှင့် စီမံကိန်းစတင်ခြင်း",
    "Form teams, pick a relative-focused project, and ship a proposal.",
    "အဖွဲ့ဖွဲ့ပြီး၊ relative အတွက်စီမံကိန်းရွေးကာ proposal တစ်ခု တင်သွင်းခြင်း။",
  ],
  [
    "4",
    "Context Expansion Ecosystem",
    "Context ချဲ့ထွင်ရေး ဂေဟစနစ်",
    "Skills, rules, MCP servers, and memory — growing context without chaos.",
    "Skills၊ rules၊ MCP servers နှင့် memory — အခြေအနေမဆိုးဘဲ context ကို ချဲ့ထွင်ခြင်း။",
  ],
  [
    "5",
    "Workflow + Capability + Optimization",
    "Workflow၊ စွမ်းရည်နှင့် အကောင်းဆုံးဖြစ်အောင်ပြုလုပ်ခြင်း",
    "Ship faster: plan-first workflows, agent orchestration, and token/cost control.",
    "ပိုမြန်စွာပို့ဆောင်ရန် — plan-first workflow၊ agent orchestration နှင့် token/ကုန်ကျစရိတ်ထိန်းချုပ်မှု။",
  ],
  [
    "6",
    "Polish + Deployment",
    "ပြုပြင်ခြင်းနှင့် ဖြန့်ဝေခြင်း",
    "Polish the build, wire CI/CD, and deploy to production.",
    "Build ကိုပြုပြင်ပြီး CI/CD ချိတ်ကာ production သို့ဖြန့်ဝေခြင်း။",
  ],
  [
    "7",
    "Tool Landscape + Build Sprint",
    "ကိရိယာများအနစမြေပုံနှင့် Build Sprint",
    "Rank CLIs/IDEs/MCPs, then sprint on your build with peer feedback.",
    "CLI/IDE/MCP များကိုအဆင့်သတ်မှတ်ပြီး peer feedback ဖြင့် build sprint ဆင်းခြင်း။",
  ],
  [
    "8",
    "Demo Day + Community",
    "Demo Day နှင့် အသိုက်အဝန်း",
    "Demo Day run-of-show, awards, and joining the alumni community.",
    "Demo Day run-of-show၊ ဆုများနှင့် ဘွဲ့ရအသိုက်အဝန်းဝင်ရောက်ခြင်း။",
  ],
].map(([n, en, my, descEn, descMy]) => ({
  id: `chapter-${n}`,
  title: { en: `Chapter ${n} — ${en}`, my: `အခန်း ${n} — ${my}` },
  category: "chapters",
  desc: { en: descEn, my: descMy },
  files: langFiles(`chapter-${n}`, ["en", "my"], ["html", "pdf"]),
}));

// Ops decks (category from slides/decks.tsv).
const OPS = [
  [
    "git-flow",
    "Git Branch & Flow",
    "Git Branch နှင့် Flow",
    "Branching models and merge flow for team repos.",
    "အဖွဲ့ repo များအတွက် branching ပုံစံနှင့် merge flow။",
  ],
  [
    "cicd",
    "CI/CD",
    "CI/CD",
    "GitHub Actions pipelines that gate every push.",
    "တိုင်းတစ်ခုတိုင်းကိုစစ်ဆေးသော GitHub Actions pipeline များ။",
  ],
  [
    "github-project",
    "GitHub Projects",
    "GitHub Projects",
    "Boards, issues, and closing the loop with Closes #N.",
    "Board၊ issue များနှင့် Closes #N ဖြင့် loop ပိတ်ခြင်း။",
  ],
  [
    "team-ops",
    "Team Ops",
    "အဖွဲ့လုပ်ငန်းစဉ်",
    "Roles, rituals, and how/why/why-not for team repos.",
    "အဖွဲ့ repo များအတွက် roles၊ rituals နှင့် how/why/why-not။",
  ],
].map(([id, en, my, descEn, descMy]) => ({
  id,
  title: { en, my },
  category: "ops",
  desc: { en: descEn, my: descMy },
  files: langFiles(id, ["en", "my"], ["html", "pdf"]),
}));

// Topic decks (category from slides/decks.tsv: topics).
const TOPICS = [
  [
    "9router",
    "9Router",
    "9Router",
    "Free AI router: one endpoint, 40+ providers, auto-fallback, token savings.",
    "အခမဲ့ AI router — endpoint တစ်ခုတည်း၊ provider 40+၊ auto-fallback၊ token သက်သာမှု။",
  ],
  [
    "routers",
    "AI Routers — Comparison",
    "AI Router များ — နှိုင်းယှဉ်ခြင်း",
    "9Router, OmniRoute, Magpie, VansRouter — which one to run, and key safety notes.",
    "9Router, OmniRoute, Magpie, VansRouter — ဘယ်ဟာသုံးမလဲနှင့် key လုံခြုံရေး။",
  ],
].map(([id, en, my, descEn, descMy]) => ({
  id,
  title: { en, my },
  category: "topics",
  desc: { en: descEn, my: descMy },
  files: langFiles(id, ["en", "my"], ["html", "pdf"]),
}));

// Guide PDFs — filenames must match scripts/sync-decks.mjs.
// [id, titleEn, titleMy, descEn, descMy, files: [lang, filename][]]
const GUIDES = [
  [
    "git-beginner",
    "Git Beginner",
    "Git အခြေခံ",
    "Myanmar-language Git primer.",
    "မြန်မာဘာသာဖြင့် Git အခြေခံလမ်းညွှန်။",
    [["en", "git_beginner.pdf"]],
  ],
  [
    "git-daily",
    "Git Daily Commands",
    "Git နေ့စဉ်အမိန့်များ",
    "Everyday Git commands, one page.",
    "နေ့စဉ်သုံး Git အမိန့်များ၊ စာမျက်နှာတစ်ခု။",
    [["en", "git_daily.pdf"]],
  ],
  [
    "git-ref",
    "Git Reference",
    "Git ကိုးကားချက်",
    "Quick lookup of Git plumbing and porcelain.",
    "Git plumbing နှင့် porcelain မြန်ဆန်စွာရှာဖွေရန်။",
    [["en", "git_ref.pdf"]],
  ],
  [
    "free-apis",
    "Free APIs & Resources",
    "အခမဲ့ API များနှင့် အရင်းအမြစ်များ",
    "Curated free APIs for your project.",
    "စီမံကိန်းအတွက်ရွေးချယ်ထားသောအခမဲ့ API များ။",
    [
      ["en", "apis.pdf"],
      ["my", "apis-my.pdf"],
    ],
  ],
  [
    "ideas-toolkit",
    "Project Ideas & Toolkit",
    "စီမံကိန်းအကြံနှင့် Toolkit",
    "Brainstorm bank + tool picks for ch-3.",
    "ch-3 အတွက်အကြံလှိုင်းဘဏ် + ကိရိယာရွေးချယ်မှုများ။",
    [
      ["en", "ch3-ideas-toolkit.pdf"],
      ["my", "ch3-ideas-toolkit-my.pdf"],
    ],
  ],
  [
    "project-guide",
    "Personal Project Guide",
    "ကိုယ်ပိုင်စီမံကိန်းလမ်းညွှန်",
    "Step-by-step guide for the personal build.",
    "ကိုယ်ပိုင် build အတွက်အဆင့်ဆင့်လမ်းညွှန်။",
    [
      ["en", "ch3-personal-project-guide.pdf"],
      ["my", "ch3-personal-project-guide-my.pdf"],
    ],
  ],
  [
    "github-search",
    "GitHub Search",
    "GitHub ရှာဖွေရေး",
    "Find code, skills, and MCP servers with GitHub search.",
    "GitHub search ဖြင့် code၊ skill နှင့် MCP server များရှာဖွေခြင်း။",
    [
      ["en", "GITHUB_SEARCH-en.pdf"],
      ["my", "GITHUB_SEARCH.pdf"],
    ],
  ],
  [
    "setup",
    "Setup Guide",
    "ပြင်ဆင်မှုလမ်းညွှန်",
    "Machine setup checklist for day one.",
    "ပထမနေ့အတွက်စက်ပြင်ဆင်မှု checklist။",
    [["en", "SETUP.pdf"]],
  ],
  [
    "pricing",
    "Pricing Guide",
    "စျေးနှုန်းလမ်းညွှန်",
    "Model pricing and cost-control basics.",
    "Model စျေးနှုန်းနှင့်ကုန်ကျစရိတ်ထိန်းချုပ်မှုအခြေခံများ။",
    [["en", "PRICING.pdf"]],
  ],
  [
    "certs",
    "Certificate Guide",
    "အောင်လက်မှတ်လမ်းညွှန်",
    "How cohort certificates are earned.",
    "Cohort အောင်လက်မှတ်များမည်သို့ရရှိသလဲ။",
    [["en", "certs.pdf"]],
  ],
  [
    "linux-commands",
    "50 Linux Commands",
    "Linux အမိန့် ၅၀ ခု",
    "The 50 commands you will actually use.",
    "တကယ်သုံးမည့်အမိန့် ၅၀ ခု။",
    [["en", "50-linux-commands.pdf"]],
  ],
  [
    "git-guide-my",
    "Git Guide (MY)",
    "Git လမ်းညွှန် (မြန်မာ)",
    "Full Git guide in Burmese.",
    "မြန်မာဘာသာဖြင့် Git လမ်းညွှန်အပြည့်အစုံ။",
    [["my", "git-guide-my.pdf"]],
  ],
  [
    "markdown-guide",
    "Markdown Guide",
    "Markdown လမ်းညွှန်",
    "Markdown syntax cheat sheet.",
    "Markdown syntax cheat sheet။",
    [["en", "markdown-guide.pdf"]],
  ],
  [
    "claude-code-quickref",
    "Claude Code Quick Reference",
    "Claude Code အမြန်ကိုးကားချက်",
    "One-page Claude Code command reference.",
    "Claude Code command စာမျက်နှာတစ်ခုတည်းကိုးကားချက်။",
    [["en", "claude-code-quickref.pdf"]],
  ],
  [
    "journey-map",
    "Learner Journey Map",
    "သင်ယူသူခရီးပုံမြေပုံ",
    "Map of the cohort journey from setup to demo day.",
    "ပြင်ဆင်မှုမှ demo day အထိ cohort ခရီးပုံမြေပုံ။",
    [["en", "journey-map.pdf"]],
  ],
  [
    "recommended-courses",
    "Recommended Courses",
    "အကြံပြုသင်တန်းများ",
    "Courses worth your time after the cohort.",
    "Cohort ပြီးနောက်အချိန်တန်သောသင်တန်းများ။",
    [["en", "recommended-courses.pdf"]],
  ],
  [
    "git-certifications",
    "Git Certifications",
    "Git အောင်လက်မှတ်များ",
    "Which Git certs matter and why.",
    "Git အောင်လက်မှတ်များအနက်မည်သည်အရေးကြီးသလဲ။",
    [["en", "git-certifications.pdf"]],
  ],
  [
    "social-share",
    "Social Share Kit",
    "လူမှုကွန်ရက်မျှဝေရေး Kit",
    "Templates for sharing your project.",
    "စီမံကိန်းမျှဝေရန်နမူနာများ။",
    [["en", "social-share.pdf"]],
  ],
  [
    "social-share-my",
    "Social Share Kit (MY)",
    "လူမှုကွန်ရက်မျှဝေရေး Kit (မြန်မာ)",
    "Burmese sharing templates.",
    "မြန်မာဘာသာမျှဝေရေးနမူနာများ။",
    [["my", "social-share-my.pdf"]],
  ],
].map(([id, en, my, descEn, descMy, files]) => ({
  id,
  title: { en, my },
  category: "guides",
  desc: { en: descEn, my: descMy },
  files: files.map(([lang, name]) => ({
    lang,
    format: "pdf",
    href: `/decks/guides/${name}`,
  })),
}));

export const resourceManifest = [...CHAPTERS, ...OPS, ...TOPICS, ...GUIDES];

export const resourceCategories = [
  { key: "chapters", labelKey: "catChapters" },
  { key: "ops", labelKey: "catOps" },
  { key: "topics", labelKey: "catTopics" },
  { key: "guides", labelKey: "catGuides" },
];

/** Hrefs whose file is missing under publicDir. Empty = all present. */
export const checkResourceFiles = (publicDir) =>
  resourceManifest
    .flatMap((e) => e.files.map((f) => f.href))
    .filter((href) => !fs.existsSync(path.join(publicDir, href)));
