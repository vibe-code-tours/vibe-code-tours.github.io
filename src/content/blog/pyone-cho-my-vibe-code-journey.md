---
title: "Pyone Cho's VibeCode Journey - PWE"
github: pyone-cho
cohort: 1
date: 2026-12-12
language: my
demo: https://dev.pwe-mm.site
repo: https://github.com/pyone-cho/pwe
tags: [vibecode, journey]
---

## ၁။ အစ

Vibe Code Tours Cohort 1 ကို join ခဲ့တဲ့အချိန်မှာ ကျွန်တော်က code ရေးတာ နဲ့ AI ကို copy-paste သုံးနေတဲ့ အဆင့်မှာပဲ ရှိပါသေးတယ်။ Chat AI ဆီ ဟိုကူး ဒီထည့် လုပ်နေရတာကို မကြိုက်ဘဲ terminal ထဲကနေ agentic coding နဲ့ တကယ် အလုပ်လုပ်နိုင်အောင် သင်ယူချင်လို့ join ခဲ့ပါတယ်။

မြန်မာနိုင်ငံမှာ အသင်းအဖွဲ့တွေ (အားကစားကလပ်၊ တက္ကသိုလ်အသင်း၊ community group၊ NGO) တွေက အဖွဲ့ဝင်စာရင်း၊ ပွဲစဉ်၊ ငွေကြေး၊ ကြေညာချက်တွေကို တစ်နေရာတည်းမှာ စနစ်တကျ စီမံခန့်ခွဲနိုင်ဖို့ PWE ကို ဖန်တီးခဲ့ပါတယ်။ 2 ပတ် MVP cycle နဲ့ စတင်ခဲ့ပြီး Claude Code ကို အဓိက အသုံးပြုပြီး တည်ဆောက်ခဲ့ပါတယ်။

## ၂။ အခက်အခဲ

### အခက်အခဲ (၁): Login / Register ပထမဆုံး request မှာတင် HTTP 429 ပြန်နေတာ

- **ဘာဖြစ်လဲ:** `/api/v1/auth/login` နဲ့ `/api/v1/auth/register` ကို ပထမဆုံး ခေါ်တဲ့အခါမှာတင် HTTP 429 Too Many Requests ပြန်ပြီး app ကို လုံးဝ သုံးလို့မရ ဖြစ်နေပါတယ်။ Express ရဲ့ rate limiter ကို ပြင်တာတွေ လုပ်ခဲ့ပေမဲ့ ဘာမှ မထိရဘူး။
- **ဘယ်လို debug လုပ်လဲ:** Network tab နဲ့ backend logs ကြည့်တော့ error message က Express ကနေ မဟုတ်ဘဲ nginx proxy layer ကနေ ပြန်နေတာ တွေ့ပါတယ်။ နောက် nginx.conf ကို ကြည့်တော့ `limit_req_zone` က `5r/m` နဲ့ `burst=5` သတ်မှတ်ထားတာ တွေ့ပါတယ်။
- **ဘယ်လို ကျော်ခဲ့လဲ:** nginx မှာ `rate=30r/m`, `burst=10` လို့ ပြင်ပြီး Express `authLimiter` (10 requests / 15 min) ကို second layer အဖြစ် ထားခဲ့ပါတယ်။ nginx က early abuse ကို ပိတ်ပြီး Express က application-level ပိတ်ဆို့ပေးတဲ့ defense-in-depth ဖြစ်သွားပါတယ်။
- **ဘာတွေ မအောင်မြင်ခဲ့လဲ:** အစပိုင်းမှာ backend `rateLimit.middleware.ts` ကိုပဲ ပြင်ပြီး container တွေ restart လုပ်ခဲ့တာတွေ ဘာမှ မထိရဘူး — limit က nginx layer မှာ ရှိနေလို့ပါ။

### အခက်အခဲ (၂): Token refresh ပြီးတာနဲ့ `/login` ကို ပြန်ရောက်နေတာ

- **ဘာဖြစ်လဲ:** Access token သက်တမ်းကုန်လို့ 401 ပြန်တဲ့အခါ interceptor က refresh လုပ်ပေမဲ့ token က `undefined` ဖြစ်ပြီး `Bearer undefined` နဲ့ retry လုပ်တာကြောင့် user က လုပ်နေတဲ့ အလုပ်ကနေ `/login` ကို ပြန်ပို့ခံရပါတယ်။
- **ဘယ်လို debug လုပ်လဲ:** `axios.ts` interceptor ကို ကြည့်တော့ `data.accessToken` နဲ့ `data.refreshToken` ကို တိုက်ရိုက် ဖတ်နေတာ တွေ့ပါတယ်။ ဒါပေမဲ့ backend က response ကို `{ success, data: { accessToken, refreshToken } }` လို့ nested ပုံစံ ပြန်နေလို့ `data.data.accessToken` ဖတ်မှ မှန်မယ်။ Network tab မှာ response body နဲ့ နှိုင်းယှဉ်ပြီး အတည်ပြုခဲ့ပါတယ်။
- **ဘယ်လို ကျော်ခဲ့လဲ:** `data.data` ကို destructure ပြီး `accessToken`/`newRefreshToken` ထုတ်ယူသုံးခဲ့ပါတယ်။ အပြင် raw `axios` အစား configured `api` instance ကို သုံးပြီး refresh လုပ်ခဲ့ပါတယ် (raw axios သုံးရင် base URL / headers မပါတာကြောင့်)။
- **ဘာတွေ မအောင်မြင်ခဲ့လဲ:** အစပိုင်းမှာ token ကို localStorage ထဲ သိမ်းပြီး retry လုပ်တာ အလုပ်မဖြစ်ဘူး — token က `undefined` ဖြစ်နေလို့ပါ။ Backend response shape ကို အရင် မသိခဲ့လို့ frontend ဘက်ကိုပဲ လိုက်ပြင်နေခဲ့ပါတယ်။

## ၃။ အောင်မြင်မှု

PWE — Organization Management Platform ဆိုတာ မြန်မာနိုင်ငံက အသင်းအဖွဲ့တွေအတွက် multi-tenant SaaS ဖြစ်ပြီး အဖွဲ့ဝင်စီမံခန့်ခွဲမှု၊ ပွဲစဉ်နှင့် မှတ်ပုံတင်မှု၊ တက်ရောက်မှု စာရင်း၊ ငွေကြေး မှတ်တမ်း၊ ကြေညာချက်နှင့် အခြေခံ report တွေကို တစ်နေရာတည်းမှာ စီမံပေးပါတယ်။ အဖွဲ့တစ်ခုချင်းစီက ကိုယ်ပိုင် workspace နဲ့ data isolation ရှိပြီး Admin / Staff / Member role ၃ မျိုးနဲ့ ခွဲခြား အသုံးပြုနိုင်ပါတယ်။

- **Demo:** https://dev.pwe-mm.site
- **Repo:** https://github.com/pyone-cho/pwe
- **Screenshot:** (အောက်ပါပုံများ)

  ![PWE Landing Page](/blog/pyone-cho/01-landing-page.png)

  ![PWE Dashboard](/blog/pyone-cho/03-dashboard.png)

  ![PWE Members](/blog/pyone-cho/04-members.png)

  ![PWE Create Event Wizard](/blog/pyone-cho/07-create-event.png)

PWE ရဲ့ အခြေခံ flow ကတော့ signup လုပ်ပြီး organization workspace ရ → member တွေ ထည့် → event တွေ 4-step wizard နဲ့ ဖန်တီး → public/member registration ဖွင့် → attendance check-in → payment မှတ်တမ်း စသဖြင့် ဖြစ်ပါတယ်။ Cohort 1 မှာ အခြားသူငယ်ချင်းတွေက PWE ကို စမ်းသပ်ပြီး GitHub Issues ၁၈ ခု ဖွင့်ပေးခဲ့တာ (429 rate limit, JWT secret အားနည်းချက်, Axios token refresh path စသဖြင့်) ကြောင့် app က ပိုခိုင်မာလာပါတယ်။ 2 ပတ် MVP cycle နဲ့ 7 ခုလုံး ပြီးစီးအောင် တည်ဆောက်ခဲ့ပြီး Node.js + Express + TypeScript (backend)၊ React + Vite + Tailwind (frontend)၊ PostgreSQL 16 + Prisma (database) ကို အသုံးပြုပါတယ်။ Multi-tenancy ကို application level (Prisma middleware က `org_id` filter ထည့်ပေးတာ)၊ database level (PostgreSQL RLS) နှင့် auth level (JWT ထဲက `orgId` claim) ၃ ဆင့်နဲ့ ထိန်းထားပါတယ်။ Code မရေးခင် Feature-spec, tech-stack, architecture, api-design, database-schema, deployment စတဲ့ docs တွေကို အရင်ရေးထားပြီး အဲဒီ doc တွေကို အခြေခံပြီး Claude Code agents/skills တွေနဲ့ တည်ဆောက်ခဲ့ပါတယ်။

## ၄။ ဘာတွေ သိခဲ့လဲ (Toolbox)

### ၁) Claude Code + project-specific Subagents

- **ဘာလုပ်ပေးလဲ:** Terminal ထဲကနေ codebase တစ်ခုလုံးကို နားလည်ပြီး ဖိုင်ဖတ်/ပြင်/command run/debug လုပ်ပေးတဲ့ agentic CLI tool ပါ။ Subagent တွေကို သီးသန့်တာဝန်ခွဲပေးနိုင်ပါတယ်။
- **ဘယ်လို အသုံးချလဲ:** `src/.claude/agents/` ထဲမှာ backend-api, database, frontend, ui-ux-pro-max, devops, swagger-generator စသဖြင့် project-specific agent တွေ သတ်မှတ်ပြီး တာဝန်ခွဲခိုင်းပါတယ်။
- **ဘာကြောင့် ကြိုက်လဲ:** Context အပြည့်အစုံ မြင်နေရတဲ့အပြင် parallel လုပ်နိုင်လို့ workflow မြန်ပါတယ်။
- **အားနည်းချက်:** Prompt မရှင်းရင် မလိုအပ်တဲ့ ဖိုင်တွေပါ လျှောက်ပြင်တတ်သလို token အကုန်အကျ မြန်ပါတယ်။

### ၂) Scaffold Skills (scaffold-api, scaffold-feature, scaffold-model စသည်)

- **ဘာလုပ်ပေးလဲ:** Route → controller → service → validation လို ပုံစံတူ ဖိုင်တွေကို တစ်ခါတည်း scaffold လုပ်ပေးတဲ့ reusable instruction module တွေပါ။
- **ဘယ်လို အသုံးချလဲ:** `src/.claude/skills/` ထဲမှာ သိမ်းပြီး endpoint/feature/model အသစ်ထည့်တိုင်း ခေါ်သုံးပါတယ်။
- **ဘာကြောင့် ကြိုက်လဲ:** Convention တသမတ်တည်း ထိန်းပေးပြီး boilerplate အရေးကို အချိန်သက်သာပါတယ်။
- **အားနည်းချက်:** Skill တွေ အရမ်းများလာရင် ဘယ်အချိန် ဘာသုံးရမလဲ ရွေးရခက်တတ်ပါတယ်။

### ၃) Project Workflow Rules + CLAUDE.md (docs-driven development)

- **ဘာလုပ်ပေးလဲ:** အလုပ်မစမီ Feature-spec, tech-stack, dev-deployment ကို အရင်ဖတ်ရမယ်၊ ပြီးရင် docs ကို ပြန် update လုပ်ရမယ်လို့ စည်းကမ်းသတ်မှတ်ထားတဲ့ rule file (`project-workflow.md`) နဲ့ convention doc တွေပါ။
- **ဘယ်လို အသုံးချလဲ:** `src/.claude/rules/project-workflow.md` နဲ့ `src/CLAUDE.md` ကို agent တွေ အရင်ဖတ်စေပြီး implementation ပြီးတိုင်း docs ကို update လုပ်ပါတယ်။
- **ဘာကြောင့် ကြိုက်လဲ:** Code နဲ့ doc မကွာသွားအောင် ထိန်းပေးပြီး နောက်လူ (နှင့် ကိုယ်တိုင်) ပြန်ဖတ်ရင် နားလည်လွယ်ပါတယ်။
- **အားနည်းချက်:** Docs ပြန်မရေးရင် rule က အလုပ်မဖြစ်ပါဘူး — စည်းကမ်းကို လိုက်နာရမှာ ဖြစ်ပါတယ်။

### ၄) chrome-devtools MCP (browser automation)

- **ဘာလုပ်ပေးလဲ:** Playwright မသုံးဘဲ browser automation, screenshot, DOM inspection, network monitoring, performance analysis တွေ လုပ်ပေးတဲ့ MCP server ပါ။
- **ဘယ်လို အသုံးချလဲ:** `.claude/settings.json` မှာ `chrome-devtools` MCP server ထည့်ပြီး screenshot နဲ့ network request စစ်တာတွေ လုပ်ပါတယ်။
- **ဘာကြောင့် ကြိုက်လဲ:** Agent က browser ထဲ တိုက်ရိုက် ဝင်ကြည့်ပြီး bug ရှာပေးနိုင်လို့ debugging မြန်ပါတယ်။
- **အားနည်းချက်:** MCP server တွေ အများကြီး တစ်ပြိုင်နက် ဖွင့်ထားရင် context window နေရာယူပါတယ်။

### ၅) GitHub Actions CI + Semgrep + Dependabot

- **ဘာလုပ်ပေးလဲ:** PR တင်တိုင်း lint/test စစ်တဲ့ CI workflow, Semgrep နဲ့ security scan, Dependabot က dependency update PR တွေ အလိုအလျောက် ဖွင့်ပေးတဲ့ အစုအဖွဲ့ပါ။
- **ဘယ်လို အသုံးချလဲ:** `.github/workflows/ci.yml`, `security.yml` နဲ့ `dependabot.yml` ကို သတ်မှတ်ပြီး merge မလုပ်ခင် CI pass ရမယ်လို့ စည်းကမ်းထားပါတယ်။
- **ဘာကြောင့် ကြိုက်လဲ:** လူလက်နဲ့ တစ်ခါတည်း မစစ်နိုင်တဲ့ အပိုင်းတွေကို အလိုအလျောက် စစ်ပေးလို့ အမှား လျော့ပါးပါတယ်။
- **အားနည်းချက်:** Workflow မကောင်းရင် false positive တွေ များပြီး PR merge နှောင့်နှေးတတ်ပါတယ်။

## ၅။ ရှေ့ဆက်

- **မသိသေးတာ:** Payment gateway (KBZ Pay, Wave Money) integration, offline-first PWA နဲ့ QR code attendance တွေကို လက်တွေ့ စမ်းသပ်ရဦးမှာပါ။
- **နောက်ထပ် လုပ်ချင်တာ:** PWE ကို production တင်ပြီး မြန်မာဘာသာ UI ထည့်တာ၊ custom branding per org လုပ်တာ။
- **နောက်လူတွေကို အကြံ ၁ ခု:** Code မရေးခင် CLAUDE.md နဲ့ docs (Feature-spec, tech-stack) ကို အရင်ရေးထားပါ — agent တွေက အဲဒီ doc တွေကို အခြေခံပြီး consistent ဖြစ်တဲ့ code ထွက်လာပါတယ်။

---

နောက်ဆုံးအနေနဲ့ ဒီ post ကို အဆုံးထိ ဖတ်ပေးတဲ့ သင့်ကိုလည်း ကျေးဇူးတင်ပါတယ်ခင်ဗျာ 🙏
