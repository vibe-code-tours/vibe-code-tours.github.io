---
title: "SandarMA's VibeCode Journey — Nway Oo Bazaar"
github: sandarma
cohort: 1
date: 2026-12-09
language: my
demo: https://nwayoobazaar.netlify.app
repo: https://github.com/sandarma/Nway-Oo-Bazaar
tags: [vibecode, journey]
---

## ၁။ အစ

ကျွန်မဟာ React နဲ့ Node.js အပြင် software engineering background ရှိပြီးသား developerတစ်ယောက် ဖြစ်ပါတယ်။ Master study ပြီးဆုံးပြီးနောက် New Zealand မှာ job hunt လုပ်တဲ့အခါ "AI-assisted toolနဲ့အလုပ်လုပ်တတ်ဖို့" ဆိုတာကို job description တွေထဲမှာ မြင်တွေ့လာရတယ်။ Software engineering skills ရှိနေပေမယ့် AI vibe code နည်းပညာကို adaptလုပ်ဖို့အတွက် knowledge တိုးချဲ့ဖို့လိုအပ်တာကြောင့် Ko Ko Ye က manage လုပ်တဲ့ ဒီ vibe code training - cohort မှာ ပါဝင်ခဲ့ပါတယ်။

Cohort မှာ different background ရှိတဲ့လူတွေနဲ့ တွေ့ခဲ့ရတဲ့အထဲက Team 20နဲ့တွဲပြီး projectတစ်ခု အတူတည်ဆောက်ဖို့ စတင်ခဲ့တယ်။ Idea share လုပ်တဲ့အခါ amazing ideasအများကြီးထွက်ပေမယ့် non-profit organizationတစ်ခုဖြစ်တဲ့ New Zealand က Myanmar community fundraising group ကိုကူညီချင်လို့ ဒီprojectကိုရွေးခဲ့တယ်။ အစပိုင်းမှာ "Kone Sone Sine" projectအဖြစ်နဲ့ စတင်ခဲ့ပြီး ကျွန်မက project manager role ကိုတာဝန်ယူကာ taskတွေ distributeလုပ်တာ၊ weekly meetingတွေခေါ်တာ၊ progress trackလုပ်တာ၊ team20နဲ့ အတူတွဲပြီး အလုပ်လုပ်တာတွေကို တာဝန်ယူခဲ့တယ်။ အဆင့်တစ်ဆင့်ပြီးတဲ့အခါ first phaseကို deliverလုပ်ခဲ့တယ်။ နောက်ပိုင်းမှာ team နဲ့ time zone ကွာခြားမှုကြောင့် projectကို forkလုပ်ပြီး production releaseအတွက် တစ်ယောက်တည်း ဆက်လက်အလုပ်လုပ်ခဲ့တယ်။ ဒီလိုနဲ့ ဒီprojectဟာ "Nway Oo Bazaar"အဖြစ် ရောက်ရှိလာခဲ့ပြီး change requests၊ bug fixesနဲ့ တခြားအဆင့်တွေကို ဆက်လက်လုပ်ဆောင်နေပါတယ်။

## ၂။ အခက်အခဲ

### အခက်အခဲ (၁): Prompt ကိုကောင်းကောင်းမရေးတတ်ခြင်းနဲ့ Hallucination

- **ဘာဖြစ်လဲ:** အစမှာ "ဒီ featureလုပ်ပါ"၊ "ဒီ bugဖြေရှင်းပါ" လို vague promptတွေပဲ ပေးခဲ့တယ်။ ဒီလိုနဲ့ AI က မှားယွင်းတဲ့ library API၊ function name၊ contextမပါတဲ့ codeတွေကို hallucinate ပြီးပြန်တယ်။ ရလဒ်အနေနဲ့ errorတွေ အကြိမ်ကြိမ်ထွက်ပြီး iterationတွေ များလာတယ်။
- **ဘယ်လို debug လုပ်လဲ:** AIပြန်တဲ့ codeတွေကို မယုံဘဲ ဖတ်စစ်တယ်။ Error messageတွေကို pasteလုပ်ပြီးရှိတဲ့ code context၊ expected behavior၊ environment စတာတွေနဲ့အတူ ပြန်ပြောတယ်။ ဘာကြောင့် hallucinationဖြစ်ရတာလဲဆိုတာ promptနဲ့ AI ရဲ့ knowledge gap ကြောင့် ဖြစ်တယ်ဆိုတာ သိလာတယ်။
- **ဘယ်လို ကျော်ခဲ့လဲ:** Project instruction file (CLAUDE.md) တည်ဆောက်တာ၊ libraryသုံးမယ်ဆိုရင် Context7နဲ့ docsကိုအရင် query လုပ်ခိုင်းတာ၊ scope/constraint/exampleတွေ promptထဲမှာ ရှင်းရှင်းလင်းလင်းထည့်တာတွေလုပ်ပြီး hallucination နဲ့ wrong-guess တွေ သိသိသာသာ လျှော့ချနိုင်တယ်။
- **ဘာတွေ မအောင်မြင်ခဲ့လဲ:** "Error ကို fixပါ"၊ "best practice နဲ့ လုပ်ပါ" လို vague instruction တွေကတော့ AI က လုပ်ပေမယ့် ကိုယ်မလိုချင်တဲ့ changeတွေ အများကြီးပါလာတယ်။ Prompt ကို exactရေးတတ်လာတာက အချိန်ယူရပေမယ့် Prompt ကိုကောင်းကောင်းမရေးဘဲ vibe code လုပ်တာကတော့ ပိုပြီး အချိန်ကုန်တယ်ဆိုတာသိခဲ့တယ်။

### အခက်အခဲ (၂): Token ကုန်ခြင်း၊ Context ပျောက်ခြင်းနဲ့ Feature → Test → Deploy Cycle

- **ဘာဖြစ်လဲ:** Sessionတစ်ခုထဲမှာ context များလွန်းရင် quality ကျတယ်၊ တစ်ခါတည်း feature အကြီးကြီးခိုင်းရင် token အများကြီးကုန်ပြီး ဘယ်အဆင့်မှာမှားသလဲဆိုတာ ရှာရခက်တယ်။ New feature၊ testing၊ deploying အဆင့်တွေကို workflow မရှိဘဲလုပ်တော့ iterationတွေ အကြိမ်များများ ပြန်လုပ်ရတယ်။
- **ဘယ်လို debug လုပ်လဲ:** ဘယ် sessionမှာ token/iteration များသလဲ၊ ဘယ်အဆင့်ကနေ context ပျောက်လဲဆိုတာ ပြန်လေ့လာတယ်။ Large task ကို small steps ခွဲမှ implementation တစ်ခုတည်းကို verify လုပ်ရလွယ်တယ်ဆိုတာ တွေ့ခဲ့တယ်။
- **ဘယ်လို ကျော်ခဲ့လဲ:** Plan-first workflow ကို စည်းမျဉ်းချမှတ်တယ် — planရေး → human approve → implement → state log update → human testing → commit/push။ Sessionတိုင်းမှာ claude.md, state file ကနေ context ပြန်ရအောင်လုပ်တာ၊ feature branchနဲ့ သီးသန့်ခွဲတာတွေကြောင့် contextပျောက်တာနဲ့ token ဖြုန်းတာကို ထိန်းနိုင်ခဲ့တယ်။
- **ဘာတွေ မအောင်မြင်ခဲ့လဲ:** "တစ်ခါတည်း shipလုပ်ပါ"၊ "ဒီ feature ကို deployလုပ်ပါ" လို အဆင့်ခွဲမထားဘဲခိုင်းရင် AI က testing မလုပ်ဘဲ၊ သို့မဟုတ် တစ်ချက်တည်းနဲ့ testing အဆင့်ကိုကျော်ပြီး ပိုပြီး issue ဖြစ်တတ်တယ်။ Workflow structure မရှိဘဲ vibe code လုပ်တာက token ရော Code quality၊ အတွက် အားနည်းတယ်ဆိုတာ ဒီအခက်အခဲကနေ သိခဲ့တယ်။

## ၃။ အောင်မြင်မှု

**Nway Oo Bazaar (NOBZ)** — Myanmar community fundraising group အတွက် full-stack preorder management platform ကို ဖန်တီးခဲ့ပါတယ်။ Facebook message ၁၀၀ ခုနဲ့ spreadsheet manage လုပ်ရတဲ့အစား event၊ menu၊ stock tracking၊ order management၊ payment verification၊ CSV export၊ analytics အဆုံးအားလုံးကို platform တစ်ခုတည်းမှာ အလုပ်လုပ်အောင် တည်ဆောက်ခဲ့တာပါ။ Communityအတွက် အလုပ်လုပ်တဲ့ real-world productတစ်ခုကို ကိုယ်တိုင်ဖန်တီးခွင့်ရတာကြောင့် proudness project ဖြစ်ပါတယ်။

- **Demo:** https://nwayoobazaar.netlify.app
- **Repo:** https://github.com/sandarma/Nway-Oo-Bazaar
- **Screenshot:** 

![Home Page](/blog/sandarma/homepage.png)

![Order Page](/blog/sandarma/ordering.png)

![Manage Menu Page](/blog/sandarma/menu_items.png)

![Organizer Dashboard Page](/blog/sandarma/dashboard.png)

Architecture ကတော့ React + Vite + Tailwind (frontend)၊ Express + Prisma + MySQL (backend, Controller → Service → Repository layered)၊ Amazon S3 payment screenshot upload တွေကို Netlify ပေါ်မှာ CI/CD နဲ့ deployလုပ်ထားပါတယ်။ Stock managementကို `prisma.$transaction`နဲ့ transactionalအဖြစ် တည်ဆောက်ထားပြီး S3 bucket ကို private ထားကာ proxy endpointနဲ့သာ imageတွေ serveလုပ်ထားပါတယ်။

Customer ဘက်ကနေ eventကြည့်တာ၊ menuကနေ itemရွေးတာ၊ bank transfer screenshot uploadတာ၊ order status trackတာတွေ အားလုံးလုပ်လို့ရပြီး organizer ဘက်ကနေကတော့ event/menu/order CRUD၊ drag & drop menu reordering၊ CSV import/export၊ user list/seller list/print out list export၊ revenue analytics၊ top 10 selling items၊ Admin/Organizer role နဲ့ invitation system အထိပါဝင်တယ်။ architecture ဒီဇိုင်းချတာကနေ code ရေးတာ၊ database migration၊ CI/CD setup၊ cloud deployment steps အားလုံးမှာ ပါဝင်ခဲ့ပါတယ်။

## ၄။ ဘာတွေ သိခဲ့လဲ (Toolbox)

### ၁) Claude Code + CLAUDE.md / state.md Workflow

- **ဘာလုပ်ပေးလဲ:** Pair programmer အဖြစ် feature planning၊ code writing၊ debugging၊ refactoring အားလုံးကို တွဲလုပ်ပေးတယ်။ Project-level instruction (CLAUDE.md) နဲ့ session state log (state.md) ကိုအသုံးချပြီး sessionတိုင်းမှာ context ပျောက်မသွားအောင်ထိန်းတယ်။
- **ဘယ်လို အသုံးချလဲ:** plan file အရင်ရေးခိုင်းပြီး ကိုယ် approvalရမှ implementလုပ်တယ်။ Implementationပြီးရင် state.md ကိုအပေါ်ဆုံးကနေ log appendလုပ်ပြီး git commit message အဖြစ်အသုံးချတယ်။
- **ဘာကြောင့် ကြိုက်လဲ:** AI ကို "လုပ်ပါ" လို့ပဲပြောရတာမဟုတ်ဘဲ ကိုယ် က direction ချပြီး AI က executionလုပ်တဲ့ collaboration pattern ဖြစ်လို့ quality နဲ့ understanding နှစ်ခုလုံးရတယ်။
- **အားနည်းချက်:** State fileတွေကို ပုံမှန် updateလုပ်မှ contextဆက်လက်အသုံးဝင်တယ်။ Updateမလုပ်ဘဲ sessionကြာရင် memory lossဖြစ်နိုင်တယ်။

### ၂) Context7 (Library Docs Lookup)

- **ဘာလုပ်ပေးလဲ:** Prisma၊ React၊ Express စတဲ့ library တွေရဲ့ docsနဲ့ API examplesကို ယူပေးတယ်။
- **ဘယ်လို အသုံးချလဲ:** Code မရေးခင် library API သုံးမယ်ဆိုရင် အရင် docs queryလုပ်ပြီးမှ implementationရေးတယ်။
- **ဘာကြောင့် ကြိုက်လဲ:** Training data ဟောင်းနေလို့ လိုအပ်တဲ့ up to date dependencies, syntax တွေ မရမှာကို ကာကွယ်ပေးတယ်။ Prisma migration လို configရှုပ်တဲ့အခါ docs တိုက်ရိုက်ကြည့်ရတာထက် အများကြီးမြန်တယ်။
- **အားနည်းချက်:** အကြောင်းအရာအသေးစိတ် queryလုပ်ရမှ ရလဒ်ကောင်းတယ်။ ဘာမေးမှန်းမသိတဲ့အခါ vague queryနဲ့ဆို မလိုအပ်တဲ့ doc တွေပဲပြန်တယ်။

### ၃) Playwright MCP (Browser Testing)

- **ဘာလုပ်ပေးလဲ:** Browser ကိုအသုံးပြုပြီး UI feature တွေကို live environment မှာ navigate၊ click၊ screenshotရိုက်ခြင်းအားဖြင့် verifyလုပ်တယ်။
- **ဘယ်လို အသုံးချလဲ:** Manual testing phase မှာ bug reportပေးတဲ့အခါ AI က browserကို ကိုယ်တိုင်ဖွင့်ပြီး issue reproduceလုပ်၊ fixပြီးရင်ပြန် verifyလုပ်တယ်။
- **ဘာကြောင့် ကြိုက်လဲ:** ဒီ projectမှာ automated test suite မရှိလို့ browser-level verificationက အဓိက quality gate ဖြစ်တယ်။ Timezone bug လို visual issue တွေကို code reading တစ်ခုတည်းနဲ့မမြင်ရဘဲ screenshotနဲ့ တိုက်ရိုက်မြင်ရတယ်။
- **အားနည်းချက်:** Full app flowအားလုံး walk-through လုပ်ရတာ ကြာတယ်။ Database state လို backend data ကို browserကနေ ပြင်လို့မရလို့ server-side issue တွေအတွက်တော့ log/code reading ကိုပဲ ဆက်ကြည့်ရတယ်။

## ၅။ ရှေ့ဆက်

- **မသိသေးတာ:** ဒီ projectအတွက် Claudeကိုပဲအဓိကအသုံးချခဲ့တာမို့ တခြား AI coding toolတွေဖြစ်တဲ့ OpenAI Codex၊ GitHub Copilot၊ Cursorစတဲ့ toolတွေရဲ့ workflow၊ strength/weakness၊ ဘယ်အခြေအနေမှာ ဘယ် toolကိုသုံးသင့်လဲ ဆိုတာကို မသိသေးဘူး။ Toolတစ်ခုတည်းကိုပဲ သိထားတာထက် AI-assisted developmentအတွက် tool landscape တစ်ခုလုံးကို နားလည်ဖို့လိုသေးတယ်။
- **နောက်ထပ် လုပ်ချင်တာ:** New projectတစ်ခုကို ship မလုပ်ခင် vibe code knowledge ကိုအရင်ဖြည့်ချင်တယ်။ AI coding toolတွေရဲ့ official courseတွေ၊ certificationတွေယူတာ၊ prompt engineering techniqueတွေ၊ agentic workflow patternတွေကို စနစ်တကျ လေ့လာပြီး certificationရအောင်လုပ်ချင်တယ်။ ဒီလိုအခြေခံဖြည့်ပြီးမှနောက် projectတွေကိုဆက်လုပ်ရင် ပိုမြန် ပိုတည်ငြိမ်တဲ့ ရလဒ်ရမယ်လို့ ယုံကြည်တယ်။
- **နောက်လူတွေကို အကြံ ၁ ခု:** AI ကို code generatorအဖြစ်ပဲမမြင်ပါနဲ့ — project instruction (CLAUDE.md) နဲ့ state tracking လို structureနဲ့တွဲသုံးမှ "AI ကရေးတဲ့ code ကိုနားလည်ပြီး ပြင်တတ်တဲ့ developer" ဖြစ်လာမယ်။ Planအရင်ချ၊ approveရမှ codeရေး၊ ပြီးရင် state logတင်၊ ကိုယ် testingအဆင့်ကိုခွဲထားတဲ့ workflowက ဒီ journey မှာ အကျိုးအများဆုံးအဆင့်ဖြစ်တယ်။