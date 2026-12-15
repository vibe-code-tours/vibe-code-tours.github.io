---
title: "SchoolHub ကို ကျွန်တော် ဘယ်လို build ခဲ့လဲ"
github: myoaung
cohort: 1
date: 2026-12-13
language: my
demo: https://schoolhub-mm.vercel.app/
tags: [vibecode, journey, schoolhub, myanmar-school, school-project]
---

## ၁။ အစ

VibeCode မစခင် SchoolHub က idea ပဲ ရှိပါသေးတယ်။ ဘယ်က စရမယ်ဆိုတာ မသိခဲ့ပါဘူး။ မစနိုင်ခဲ့တာက နည်းပညာအခက်အခဲရော budget အခက်အခဲရော ရှိနေလို့ပါ — နည်းပညာအရ AI ကို ထိထိရောက်ရောက် ဘယ်လို အသုံးမချတတ်ဘူး၊ budget အရဆို Server ဖိုးတို့ Domain ဖိုးကအစ မရှိဘူးလေ။

VibeCode Tours ကို join ခဲ့တာက AI ကို ကောင်းကောင်း အသုံးချတတ်ချင်လို့ပါ။ ပြီးတော့ ကိုယ်သင်လိုက်ရတာတွေကို တခြားသူတွေနဲ့ ပြန်မျှဝေပြီး ကူညီချင်လို့ပါ။ VibeCode Tours က အဲဒီအခက်အခဲတွေကို ရှင်းရှင်းလင်းလင်း ကူညီဖြေရှင်းပေးခဲ့ပါတယ် — Claude ကို လက်တွေ့အသုံးချတတ်စေခဲ့တယ်၊ API ဖိုးကအစ စိစဉ်ပေးလို့ အများကြီးအထောက်ကူဖြစ်ခဲ့ပါတယ်။ Join ပြီးနောက် တစိုက်မတ်မတ် လေ့လာသင်ယူရင်းနဲ့ SchoolHub ကို အကောင်ထည်ဖော်ခဲ့ပါတယ် — အရင်ဆုံးက Backend အပိုင်းနဲ့ Business Logic ကို Foundation ကောင်းအောင် ပြုပြင်ခဲ့ပါတယ်။

## ၂။ အခက်အခဲ

### အခက်အခဲ (၁): Student registration မှာ race condition

- **ဘာဖြစ်ခဲ့လဲ:** Student စာရင်းသွင်းတဲ့ flow မှာ လူတစ်ယောက်ထက်ပိုပြီး တစ်ပြိုင်နက် register လုပ်ရင် seat limit ကျော်သွားတာ၊ student ID ထပ်သွားတာမျိုး ဖြစ်နိုင်တာကို တွေ့ခဲ့ပါတယ်။
- **ဘယ်လို debug လုပ်ခဲ့လဲ:** OpenCode နဲ့ security hardening လုပ်ရင်းက race condition တွေကို စတင်တွေ့ခဲ့ပါတယ်။ ပြီးနောက် Claude Code CLI နဲ့ code တစ်ခုလုံးကို audit ခိုင်းခဲ့ပါတယ်။ အဲဒီ audit က ပြင်စရာ ၉ ချက် ထုတ်ပေးခဲ့ပြီး race condition၊ RBAC အကွက်လပ်၊ SQL injection တို့ ပါပါတယ်။
- **ဘယ်လို ကျော်ခဲ့လဲ:** Registration ကို transaction ထဲ ထည့်ပြီး seat count စစ်တာနဲ့ student ID ထုတ်တာကို အတူတူ လုပ်အောင် ပြင်ခဲ့ပါတယ်။ ပြီးတော့ Resend နဲ့ email verification၊ admin approval၊ duplicate စစ်တာတွေ ထည့်ပြီး flow တစ်ခုလုံးကို ပြန်ဖွဲ့ခဲ့ပါတယ်။ ပြင်ချက် ၉ ချက်လုံးကို test ရေးပြီး အားလုံး pass ဖြစ်အောင် လုပ်ခဲ့ပါတယ်။
- **ဘာတွေ မအောင်မြင်ခဲ့လဲ:** Password ပြောင်းရင် JWT token ကို invalid မလုပ်နိုင်သေးတာ တစ်ချက် ကျန်နေပါသေးတယ်။ ဒါကို နောက်ထပ် လုပ်ရမယ့် အလုပ်အဖြစ် မှတ်ထားပါတယ်။

### အခက်အခဲ (၂): Email verification နဲ့ ကိုယ်ပိုင် domain မရှိတဲ့ ပြဿနာ

- **ဘာဖြစ်ခဲ့လဲ:** Student စာရင်းသွင်းတဲ့အခါ email ကို အတည်ပြုချင်ပါတယ်။ ဒါပေမယ့် ကိုယ်ပိုင် domain မရှိခဲ့လို့ email ပို့တဲ့ service ကို ပုံမှန်အတိုင်း သုံးဖို့ ခက်ခဲခဲ့ပါတယ်။ ဒါ့အပြင် စာရင်းသွင်းသူတချို့မှာ အသုံးပြုလို့ရတဲ့ email မရှိတာမျိုးလည်း ရှိနိုင်ပါတယ်။
- **ဘယ်လို debug လုပ်ခဲ့လဲ:** Email ပို့တဲ့ နည်းလမ်းတွေကို AI နဲ့ ဆွေးနွေးပြီး ဘာတွေ ရွေးလို့ရလဲ၊ ဘာကန့်သတ်ချက်တွေ ရှိလဲ ကြည့်ခဲ့ပါတယ်။
- **ဘယ်လို ကျော်ခဲ့လဲ:** Email verification အတွက် Resend ကို သုံးပြီး `onboarding@resend.dev` sandbox sender နဲ့ စတင်ခဲ့ပါတယ်။ Email တစ်ခုတည်းကို မယုံကြည်ဘဲ admin က လက်နဲ့ အတည်ပြုတဲ့ အဆင့်ကိုပါ ထည့်ပြီး နှစ်ထပ်စနစ် လုပ်ခဲ့ပါတယ်။ Email မရှိတဲ့ သူတွေအတွက်လည်း fallback လမ်းကြောင်း ထားပေးခဲ့ပါတယ်။
- **ဘာတွေ မအောင်မြင်ခဲ့လဲ:** ကိုယ်ပိုင် domain မရှိသေးတာကြောင့် sandbox sender နဲ့ပဲ အလုပ်လုပ်နေရပါသေးတယ်။ Domain ရလာရင် sender ကို ပြောင်းဖို့ ကျန်နေပါသေးတယ်။

## ၃။ အောင်မြင်မှု

- **Demo:** https://schoolhub-mm.vercel.app/

SchoolHub က ကျောင်းတစ်ကျောင်းရဲ့ နေ့စဉ်စီမံခန့်ခွဲမှုကို တစ်နေရာတည်းမှာ လုပ်လို့ရအောင် ဆောက်ထားတဲ့ school management system ပါ။ Student စာရင်းသွင်းတာ၊ attendance မှတ်တာ၊ invoice တွေ စီမံတာတွေ ပါဝင်ပါတယ်။ Node.js/Express နဲ့ Supabase ကို အခြေခံပြီး Vercel ပေါ်မှာ deploy လုပ်ထားပါတယ်။

အလုပ်လုပ်ပုံက အခုလိုပါ။ Student က စာရင်းသွင်းတဲ့အခါ seat limit နဲ့ student ID ကို တစ်ပြိုင်နက် လုံခြုံစွာ စစ်ပါတယ်။ Email ကို Resend နဲ့ အတည်ပြုပြီး admin က လက်နဲ့ approve လုပ်မှ အတည်ဖြစ်ပါတယ်။ အသုံးပြုသူတွေကို role အလိုက် ခွင့်ပြုချက် ခွဲထားပါတယ် (deny-by-default RBAC)။ ဒါကြောင့် ကိုယ်ခွင့်မရှိတဲ့ data ကို မမြင်ရအောင် ကာကွယ်ထားပါတယ်။

SchoolHub က အခုထိ ဆက်လက် ဖွံ့ဖြိုးနေဆဲ project ဖြစ်ပြီး security hardening လုပ်ငန်းတွေ ဆက်လုပ်နေပါတယ်။

## ၄။ ဘာတွေ သိခဲ့လဲ (Toolbox)

### ၁) Claude Code subagents

- **ဘာလုပ်ပေးလဲ:** `.claude/agents/` ထဲမှာ markdown ဖိုင်တစ်ခုစီနဲ့ အလုပ်တစ်မျိုးစီအတွက် သီးသန့် agent တွေ ဖွဲ့လို့ရပါတယ်။
- **ဘယ်လို အသုံးချလဲ:** SchoolHub အတွက် rbac-auditor၊ race-condition-checker၊ registration-flow-tester၊ env-config-checker၊ api-contract-reviewer၊ supabase-migration-reviewer၊ test-runner၊ deploy-preflight၊ ui-consistency-checker ဆိုပြီး ၉ ခု ဖန်တီးထားပါတယ်။
- **ဘာကြောင့် ကြိုက်လဲ:** အလုပ်တစ်မျိုးချင်းစီကို အထူးပြု စစ်ခိုင်းလို့ရတာ ကြိုက်ပါတယ်။
- **အားနည်းချက်:** agent တစ်ခုစီရဲ့ ညွှန်ကြားချက်ကို ကိုယ်တိုင် ရေးပြီး ထိန်းသိမ်းရတာ။

### ၂) Claude Code CLI နဲ့ codebase တစ်ခုလုံး audit လုပ်တာ

- **ဘာလုပ်ပေးလဲ:** Project တစ်ခုလုံးကို ဖတ်ပြီး security နဲ့ logic ပြဿနာတွေကို စာရင်းချုပ်ပေးပါတယ်။
- **ဘယ်လို အသုံးချလဲ:** SchoolHub ကို audit ခိုင်းတဲ့အခါ ပြင်စရာ ၉ ချက် (SQL injection၊ RBAC အကွက်လပ်၊ race condition၊ email verification token expiry၊ rate limiting စသည်) တွေ့ခဲ့ပြီး test နဲ့အတူ ပြင်ခဲ့ပါတယ်။ Session ကို `claude --resume` နဲ့ ပြန်ဆက်လို့ရတာကိုလည်း သုံးခဲ့ပါတယ်။
- **ဘာကြောင့် ကြိုက်လဲ:** ကိုယ်မမြင်ခဲ့တဲ့ ပြဿနာတွေကို ဖော်ထုတ်ပေးလို့ပါ။
- **အားနည်းချက်:** ထွက်လာတဲ့ ရလဒ်တွေကို ကိုယ်တိုင် စစ်ဖို့လိုတာ၊ test မရှိရင် ပြင်ချက်မှန်မမှန် မသေချာတာ။

### ၃) OpenCode

- **ဘာလုပ်ပေးလဲ:** Terminal ထဲက AI coding agent တစ်ခုပါ။
- **ဘယ်လို အသုံးချလဲ:** SchoolHub ရဲ့ အစောပိုင်း security hardening (attendance၊ invoice၊ student endpoint တွေမှာ RBAC ထည့်တာ၊ race condition ပြင်တာ) ကို OpenCode နဲ့ လုပ်ခဲ့ပါတယ်။

## ၅။ ရှေ့ဆက်

- **မသိသေးတာ:** AI ကို professional အဆင့် အသုံးမချတတ်သေးဘူး။
- **နောက်ထပ် လုပ်ချင်တာ:** AI ကို အသုံးချပြီး ကိုယ်တတ်သိထားတာတွေနဲ့ လူအများကို ပြန်လည် ကူညီပေးချင်တယ်။
- **နောက်ပိုင်း builder တွေကို အကြံ:** လေ့လာပါ၊ ကြိုးစားပါ၊ ဇွဲမလျှော့ပါနဲ့လို့ တိုက်တွန်းပါတယ်။
