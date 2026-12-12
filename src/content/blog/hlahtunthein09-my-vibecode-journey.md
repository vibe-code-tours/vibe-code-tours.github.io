---
title: "Hla Htun Thein’s VibeCode Tour Journey"
github: hlahtunthein09
cohort: 1
date: 2026-12-09
language: my
demo: https://kill-the-laziness.vercel.app/
repo: https://github.com/hlahtunthein09/kill_the_laziness.git
tags: [vibecode, journey, agentic-coding]
---

## ၁။ အစ

AI က coding ကို တော်တော်ကျွမ်းကျွမ်းကျင်ကျင် လုပ်လာနိုင်တာကို တွေ့ရတော့ အခုမှ web development လေ့လာနေတဲ့ ကျွန်တော်ဟာ “ဒီလိုဆို junior level ကိုတောင် ဘယ်လိုလျှောက်ရပါ့၊ အခုသင်နေတာထက် ပိုပြီးသင်ရတော့မယ်၊ အလုပ်ရဖို့ ခက်လာတော့မယ်” စသဖြင့် စိုးရိမ်ပူပန်နေခဲ့တာပါ။

အဲ့ဒီအချိန်မှာ vibe coding, prompt engineering, agentic coding, context engineering စတဲ့ AI နဲ့ code ရေးတဲ့ နည်းလမ်းတွေ ပေါ်လာတော့ ဟိုဟာလုပ်ရနိုးနိုး၊ ဒီဟာလုပ်ရနိုးနိုးနဲ့ တိုင်ပတ်နေခဲ့ပါတယ်။ Facebook ပေါ်မှာ စီနီယာအကိုတို့ ပညာဒါနပြုလုပ်ပေးတဲ့ ဒီ VibeCode Tour ကို တွေ့တော့ ကိုယ်သင်ချင်တာနဲ့လည်း ကိုက်ညီနေတာမို့ တန်းပြီး join ဖြစ်သွားတာပါ။

## ၂။ အခက်အခဲ

### အခက်အခဲ (၁): AI မကြာခဏ hallucination ဖြစ်ခြင်း

- **ဘာဖြစ်လဲ:** ကျွန်တော့် personal project FocusFlow ကို လုပ်နေတုန်းက vibe coding ကို စလုပ်ဖူးတာဆိုတော့ AI chat box ကိုဖွင့်၊ လိုချင်တာပြောပြီး တန်းရေးခိုင်းတော့တာပေါ့။ Context တွေ၊ specifications တွေ သေချာမချမှတ်ထားမိပါဘူး။ Chat session ပြောင်းရင် context loss ဖြစ်မှာစိုးလို့ chat တစ်ခုတည်းမှာ feature တွေ အများကြီးရေးခိုင်းနေမိပါတယ်။ အဲ့တုန်းက handoff, context transfer နည်းလမ်းတွေနဲ့ Claude-Mem လို plugin တွေကိုလည်း မသိခဲ့ပါဘူး။ နောက်ဆုံးမှာ AI က အယောင်ယောင်အမှားမှားတွေဖြစ်၊ အဖြေတစ်ခုတည်း ခဏခဏပြန်ပေး၊ thinking process က အကြာကြီးဖြစ်ပြီး token တွေ သိန်းနဲ့ချီကုန်နဲ့ တော်တော်တိုင်ပတ်ခဲ့ပါတယ်။ ပြောရရင် AI က အကုန် handle လုပ်နိုင်မယ်အထင်နဲ့ ဆင်ကန်းတောတိုး လုပ်ခိုင်းနေမိခဲ့တာပါ။

- **ဘယ်လို debug လုပ်လဲ:** လုပ်နေတာတွေ ခဏရပ်ပြီး AI ကို ဘယ်လိုထိန်းကျောင်းရမလဲ ပြန်လေ့လာခဲ့ပါတယ်။ Chat session တစ်ခုမှာ ဘယ်လောက်များများခိုင်းမိရင် စပြီး ကြောင်တောင်တောင်ဖြစ်လာလဲ လိုက်ကြည့်ခဲ့ပါတယ်။ ကျွန်တော် Claude Code မှာ Xiaomi MiMo v2.5 Pro သုံးခဲ့တဲ့ အတွေ့အကြုံအရ compact သုံးခါလောက်လုပ်ပြီးချိန်မှာ အမှားတွေ စများလာပါတယ်။ ဒါကတော့ model နဲ့ task ပေါ်မူတည်ပြီး ကွာနိုင်ပါတယ်။ နောက်တစ်ခုက ဦးနှောက်ဘယ်လောက်ကောင်းကောင်း ခြေတွေ၊ လက်တွေ မကောင်းနေရင်လည်း အလုပ်မတွင်နိုင်ပါဘူး။ Model ကောင်းရုံနဲ့မရဘဲ သူ့ကို ထိန်းကျောင်းပေးနိုင်မယ့် harness ကောင်းကောင်း လိုတာကို သိလာရပါတယ်။ ကျွန်တော်ကိုယ်တိုင်ကလည်း specifications, system design, historical docs, planning နဲ့ reference လုပ်နိုင်မယ့် skills, MCP tools တွေကို သေချာမပြင်ဆင်ထားမိတာပါ။

- **ဘယ်လို ကျော်ခဲ့လဲ:** အစကနေ ပြန်လုပ်ဖို့ ဆုံးဖြတ်လိုက်ပြီး chatgpt browser မှာ AI နဲ့ အမေးအဖြေ၊ decision making တွေလုပ်ကာ project နဲ့သက်ဆိုင်တဲ့ research လုပ်ပါတယ်။ Research ကနေ ရလာတဲ့ ဆုံးဖြတ်ချက်တွေကို docs တွေအဖြစ် သိမ်းထားပါတယ်။ Agent အတွက် ညွှန်ကြားချက်တွေကို `AGENTS.md` မှာ ထည့်ပြီး Plan Mode မှာ implementation plan အရင်ဆောက်ပါတယ်။ လုပ်လက်စအလုပ် ဘယ်နားရောက်နေပြီလဲဆိုတာ မှတ်တမ်းတင်နိုင်မယ့် docs structure တစ်ခုလည်း ဆောက်ခဲ့ပါတယ်။ Chat တစ်ခု အရမ်းမရှည်ခင် record လုပ်ပြီး session အသစ်ကနေ ပြန်ဆက်နိုင်ဖို့ပါ။ Reference docs ဖတ်နိုင်ဖို့ Context7 MCP ကို install လုပ်ပြီး feature တွေကို အစိတ်အပိုင်းသေးသေးလေးတွေ ခွဲတည်ဆောက်ခဲ့ပါတယ်။ အတိုင်းအတာတစ်ခုအထိ ရလဒ်ကောင်းလာပေမဲ့ အလုံးစုံစင်းလုံးချောတော့ မဟုတ်ခဲ့ပါဘူး။

- **ဘာတွေ မအောင်မြင်ခဲ့လဲ:** FocusFlow မှာ timer value ကိုလိုက်ပြီး motivation notifications ဘယ်နှစောင်၊ ဘယ်အချိန်တွေမှာ ပို့မလဲဆိုတာ တွက်ချက်ရပါတယ်။ AI ကို အကြိမ်ကြိမ်ပြန်တွက်ခိုင်းပေမဲ့ မှားနေတုန်းပါပဲ။ နောက်ဆုံး စစ်ကြည့်တော့ MiMo v2.5 Pro ရဲ့ calculation က မှားနေတာပါ။ ChatGPT web မှာ ပိုစွမ်းဆောင်ရည်မြင့်တဲ့ model နဲ့ thinking effort မြှင့်ပြီး အကြိမ်ကြိမ်ပြန်တွက်ကြည့်မှ အဆင်ပြေသွားပါတယ်။ ဒါကြောင့် harness အပြင် task နဲ့ကိုက်ညီတဲ့ model ရွေးချယ်မှုကလည်း အရေးကြီးကြောင်း သိလာခဲ့ပါတယ်။ နောက်ပြီး ကျွန်တော်ဆောက်ထားတဲ့ context transfer docs structure က တစ်ယောက်တည်းလုပ်တဲ့ project အတွက် အဆင်ပြေပေမဲ့ team နဲ့လုပ်တဲ့အခါ အသုံးချဖို့ မသင့်တော်သေးပါဘူး။ အခုထိ တဖြည်းဖြည်း ပြင်ဆင်နေဆဲပါ။

### အခက်အခဲ (၂): Sugarcoating Tests

- **ဘာဖြစ်လဲ:** Coding agent တစ်ခုဟာ task တစ်ခုတည်ဆောက်တိုင်း testing ကိုပါ တွဲလုပ်တတ်ပါတယ်။ ဒါပေမဲ့ သူရေးပေးတဲ့ tests တွေက အပေါ်ယံအလွှာတွေကိုပဲ စစ်တာမျိုး များပါတယ်။ AI က requirement ကို အစကတည်းက နားလည်မှုလွဲနေရင် implementation ရော test ရော အဲ့ဒီမှားယွင်းတဲ့ ယူဆချက်အတိုင်း ဖြစ်လာနိုင်ပါတယ်။ Test က code မှန်၊ မမှန် စစ်နေတာထက် AI ကိုယ်တိုင်ရေးခဲ့တဲ့ code ကို မှန်ကြောင်း ပြန်အတည်ပြုနေသလို ဖြစ်သွားပါတယ်။ ဒါကို Self-confirming Tests သို့မဟုတ် Circular Validation လို့ ခေါ်နိုင်ပါတယ်။ ကျွန်တော်တို့ Team 06 ရဲ့ QR Dine နဲ့ personal project မှာလည်း ဒီလိုအခြေအနေတွေ ကြုံခဲ့ရပါတယ်။ Tests ရာနဲ့ချီရှိပေမဲ့ တကယ်ဖမ်းမိတဲ့ bugs က နည်းနေခဲ့တာပါ။

- **ဘယ်လို debug လုပ်လဲ:** Browser မှာ feature တွေကို အသေးစိတ် လိုက်စစ်ခဲ့ရတာပေါ့။ တော်ရုံ bug ဆို AI သိလောက်ပါတယ်ဆိုပြီး ကျော်သွားလို့မရပါဘူး။ ဥပမာ QR Dine တည်ဆောက်နေတုန်းက cashier page မှာ discount ရှိတာကို သိရဲ့သားနဲ့ ငွေတွက်တဲ့အခါ ထည့်မတွက်ဘဲ “Feature implemented, all tests passed ✅” ဆိုပြီး ထုတ်ပေးခဲ့ပါတယ်။ နောက်တစ်ခါ restaurant ID တွေနဲ့ ဆိုင်အလိုက် data ခွဲထားဖို့ စစ်ခိုင်းပေမဲ့ ဆိုင်တစ်ခုရဲ့ order ကို နောက်ဆိုင်တစ်ခုက process လုပ်လို့ရနေတဲ့ bug ကို တွေ့ခဲ့ရပါတယ်။ ကိုယ်တိုင် ထဲထဲဝင်ဝင် အခေါက်ခေါက်စစ်မှ သိလာရတာပါ။ အဲ့လို အသေးအမွှားကအစ သူ့ဘက်က ရှာမတွေ့တော့ “မင်းရေးထားတဲ့ test ရာပေါင်းများစွာက ဘာကိုစစ်တာလဲ” ဆိုပြီး AI နဲ့ စကားများရတာပေါ့။ ပြောရရင် green check mark ပြရုံနဲ့ မယုံပါနဲ့။

- **ဘယ်လို ကျော်ခဲ့လဲ:** Sugarcoating tests တွေကို လျှော့ချဖို့ အောက်ပါနိယာမနှစ်ခုကို အခြေခံပြီး testing workflow ကို ပြင်ဆင်ခဲ့ပါတယ်။

  > Tests are evidence. Tests are not proof by themselves.
  >
  > A meaningful test is valuable only if we can name the real failure it is intended to detect.
  1. **Failure Intent** — Test မရေးခင် ဒီ test က ဘယ်လိုအမှားမျိုးကို ဖမ်းပေးနိုင်ရမလဲ အရင်သတ်မှတ်ပါတယ်။
  2. **Independent Test Oracle** — Expected result ကို AI ရေးထားတဲ့ implementation ကနေ မယူဘဲ canonical specification, invariants နဲ့ acceptance contract ကနေ ယူပါတယ်။
  3. **Independent Verification** — Implementation လုပ်ခဲ့တဲ့ agent ရဲ့ test results ကိုပဲ မယုံဘဲ သီးခြား agent နဲ့ ပြန်စစ်ပါတယ်။
  4. **Evidence-based Reporting** — ဘာတွေစစ်ပြီးပြီလဲ၊ ဘာတွေမစစ်ရသေးဘူးလဲ၊ test တစ်ခုက ဘယ်အတိုင်းအတာထိ အတည်ပြုပေးနိုင်လဲဆိုတာ မှတ်တမ်းတင်ပါတယ်။

  ဒီလိုနည်းနဲ့ sugarcoating tests တွေကို အတိုင်းအတာတစ်ခုအထိ လျှော့ချနိုင်ခဲ့ပါတယ်။

- **ဘာတွေ မအောင်မြင်ခဲ့လဲ:** ကျွန်တော်ဟာ professional တစ်ဦး မဟုတ်သေးလို့ workflow ကလည်း စင်းလုံးချောတော့ မဖြစ်ပါဘူး။ State အလိုက် UI theme color ပြောင်းတာ၊ input reset လုပ်တာ၊ button animation စတဲ့ UI/UX behavior တွေအတွက် AI ကို ဘယ်လို test ရေးခိုင်းရမလဲ မကျွမ်းကျင်သေးပါဘူး။ Playwright MCP သုံးကြည့်တော့ ကျွန်တော့် PC က မနိုင်ဝန်ထမ်းရပြီး black screen, auto shutdown တွေ ဖြစ်ခဲ့ပါတယ်။ UI UX Pro Max, Hallmark, Astryx လို design skills တွေ သုံးကြည့်ပေမဲ့လည်း စိတ်တိုင်းကျတဲ့ ရလဒ်တော့ မရသေးပါဘူး။ Backend functionality testing ကို အပေါ်ကနည်းတွေနဲ့ အတော်အတန် ကောင်းအောင်လုပ်နိုင်ပေမဲ့ frontend UI/UX အပိုင်းမှာတော့ ကိုယ်တိုင် မျက်လုံးဒေါက်ထောက်ပြီး လိုက်စစ်ဖို့ လိုနေတုန်းပါပဲ။

## ၃။ အောင်မြင်မှု

ဒီ VibeCode Tour မှာ personal project အနေနဲ့ FocusFlow ဆိုတဲ့ web app နဲ့ browser extension ကို AI အကူအညီနဲ့ တည်ဆောက်ခဲ့ပါတယ်။ Team project အနေနဲ့ ကျွန်တော်တို့ Team 06 က QR Dine ဆိုတဲ့ စားသောက်ဆိုင်သုံး QR ordering system ကို အတူတကွ ပူးပေါင်းဖန်တီးခဲ့ကြပါတယ်။

### Personal Project: FocusFlow AI

ဒီ project ကို လုပ်ဖြစ်တဲ့ရည်ရွယ်ချက်က ကွန်ပျူတာနဲ့ အလုပ်လုပ်တဲ့သူတွေ မိမိအလုပ်ကို အချိန်အတိုင်းအတာတစ်ခုအထိ focus လုပ်နိုင်အောင် ကူညီပေးဖို့ပါ။ Pomodoro app နဲ့ဆင်တူပြီး ထူးခြားတာက timer run နေတဲ့အချိန် motivational messages တွေကို browser notifications အဖြစ် ပို့ပေးတာပါ။ YouTube, TikTok, Facebook တို့လို အာရုံပျက်စေနိုင်တဲ့ website တွေကို block လုပ်ထားနိုင်တဲ့ feature လည်း ပါဝင်ပါတယ်။

Extension ZIP file ကို download လုပ်၊ ဖြည်ပြီး browser ရဲ့ extension settings ကနေ Load unpacked နဲ့ ထည့်သွင်းအသုံးပြုနိုင်ပါတယ်။ FocusFlow app ထဲမှာ project တစ်ခုနဲ့ focus လုပ်မယ့်အချိန် သတ်မှတ်လိုက်ရင် timer စတင်အလုပ်လုပ်ပါတယ်။ စတင်ချိန်၊ ကြားအချိန်၊ ပြီးခါနီးနဲ့ ပြီးဆုံးချိန်တွေမှာ သက်ဆိုင်ရာ motivational messages တွေကို အချိန်အပိုင်းအခြားအလိုက် ပို့ပေးဖို့ တည်ဆောက်ထားပါတယ်။

- **Demo:** https://kill-the-laziness.vercel.app/
- **Repo:** https://github.com/hlahtunthein09/kill_the_laziness.git

#### Screenshots

- ![FocusFlow - Dashboard](/blog/hlahtunthein09/FFAI_dashboard.png)
- ![FocusFlow - Projects](/blog/hlahtunthein09/FFAI_projects.png)
- ![FocusFlow - Timer](/blog/hlahtunthein09/FFAI_timer.png)
- ![FocusFlow - Settings](/blog/hlahtunthein09/FFAI_settings.png)
- ![FocusFlow - Add Projects](/blog/hlahtunthein09/FFAI_add_projects.png)

### Team Project: QR Dine — Restaurant QR Ordering System

စားသောက်ဆိုင်ရောက်တဲ့အခါ order မှာဖို့ စားပွဲထိုးတွေကို ခေါ်မရတာ၊ မခေါ်ရဲတာမျိုး ဖြစ်နေမယ့်အစား မိမိထိုင်နေတဲ့ စားပွဲပေါ်က QR code ကို scan ဖတ်ပြီး menu ရွေး၊ order တင်နိုင်အောင် ရည်ရွယ်ထားပါတယ်။ Customer ဘက်က order တင်ပြီးရင် ပြင်ဆင်နေပြီလား၊ အသင့်ဖြစ်နေပြီလား၊ လာပို့ပြီးပြီလားဆိုတာလည်း track လုပ်နိုင်ပါတယ်။

ဒါက customer POV ပါ။ QR Dine ဟာ အဲ့လောက်ပဲမဟုတ်ပါဘူး။ Kitchen က အစားအသောက်ပြင်ဆင်တာ၊ waiter က စားပွဲဆီပို့ပေးတာ၊ cashier က bill တွက်တာ၊ manager က order records နဲ့ table status တွေ စစ်တာ၊ owner က staff တွေ စီမံခန့်ခွဲတာ စသဖြင့် သက်ဆိုင်ရာ role အလိုက် အတူတကွ အလုပ်လုပ်နိုင်အောင် တည်ဆောက်ထားတာပါ။

- **Demo:** https://qrdine-demo.vercel.app/login
- **Repo:** https://github.com/vibe-code-tours/team-06-app.git

#### Screenshots

- ![QR Dine - Customer Ordering](/blog/hlahtunthein09/CustomerOrder.png)
- ![QR Dine - Owner Dashboard](/blog/hlahtunthein09/Owner.png)
- ![QR Dine - Cashier Dashboard](/blog/hlahtunthein09/Cashier.png)
- ![QR Dine - Manager Dashboard](/blog/hlahtunthein09/Manager.png)
- ![QR Dine - Staff Dashboard](/blog/hlahtunthein09/Staff.png)
- ![QR Dine - Super Admin Dashboard](/blog/hlahtunthein09/SuperAdmin.png)

## ၄။ ဘာတွေ သိခဲ့လဲ (Toolbox)

### ၁) Context7 MCP Server

- **ဘာလုပ်ပေးလဲ:** AI agent က အလုပ်လုပ်နေတုန်း library နဲ့ framework တွေရဲ့ reference documentation တွေ ရယူဖတ်ရှုနိုင်အောင် ချိတ်ဆက်ပေးပါတယ်။
- **ဘယ်လို အသုံးချလဲ:** Task implement လုပ်နေတုန်း API usage တစ်ခုခု မရှင်းလင်းရင် Context7 ကိုသုံးပြီး docs ပြန်ဖတ်ခိုင်းပါတယ်။
- **ဘာကြောင့် ကြိုက်လဲ:** AI က သူသိထားတဲ့အချက်ကိုပဲ အားကိုးပြီး မှန်းဆရေးတာထက် reference docs ကို အခြေခံပြီး ရေးနိုင်ပါတယ်။ ကိုယ်တိုင် docs ရှာပြီး chat ထဲ copy ကူးထည့်ပေးနေရတာလည်း သက်သာပါတယ်။
- **အားနည်းချက်:** ကျွန်တော်သုံးရသလောက် ကြီးကြီးမားမား အားနည်းချက် မတွေ့သေးပါဘူး။ ဒါပေမဲ့ ရလာတဲ့ docs က project မှာသုံးနေတဲ့ library version နဲ့ ကိုက်ညီလားဆိုတာတော့ ပြန်စစ်ဖို့ လိုပါတယ်။

### ၂) GitHub MCP Server

- **ဘာလုပ်ပေးလဲ:** GitHub account နဲ့ repository တွေကို agent ကနေ access လုပ်နိုင်ပြီး GitHub ပေါ်က အလုပ်တွေ လုပ်နိုင်အောင် ချိတ်ဆက်ပေးပါတယ်။
- **ဘယ်လို အသုံးချလဲ:** Repo fetching, file changes push လုပ်တာ၊ PR creation နဲ့ issue creation စတဲ့အလုပ်တွေအတွက် အသုံးချပါတယ်။
- **ဘာကြောင့် ကြိုက်လဲ:** PR ရေးတဲ့အခါ structure ကျကျ ရေးပေးနိုင်သလို တခြား repo တစ်ခုကို ဖတ်စေချင်တဲ့အခါလည်း အသုံးဝင်ပါတယ်။
- **အားနည်းချက်:** ကျွန်တော့်အတွေ့အကြုံအရ GitHub access token သက်တမ်းကုန်တဲ့အခါ ပြန်ပြင်ရတာ၊ permission မှန်မှန်မပေးထားရင် တချို့ repo တွေ access မရတာမျိုး ရှိပါတယ်။

### ၃) UI/UX Design Skills — UI UX Pro Max, Hallmark, Astryx

- **ဘာလုပ်ပေးလဲ:** AI agent ကို UI ဆောက်တဲ့အခါ design principles, layout, typography, color နဲ့ component အသုံးပြုပုံတွေကို ကိုးကားနိုင်အောင် ကူညီပေးပါတယ်။
- **ဘယ်လို အသုံးချလဲ:** UI တစ်ခု ရေးခိုင်းတဲ့အခါ ကိုယ်လိုချင်တဲ့ design direction နဲ့ သက်ဆိုင်တဲ့ skill ကို အသုံးပြုခိုင်းပါတယ်။
- **ဘာကြောင့် ကြိုက်လဲ:** UI/UX ပိုင်း မကျွမ်းကျင်သေးတဲ့ ကျွန်တော့်အတွက် prompt သက်သက်နဲ့ ရေးခိုင်းတာထက် design reference ရှိလာပါတယ်။ ဘာတွေကို ထည့်စဉ်းစားရမလဲဆိုတာ လေ့လာဖို့လည်း အသုံးဝင်ပါတယ်။
- **အားနည်းချက်:** Skill ထည့်ထားရုံနဲ့ ကိုယ်လိုချင်တဲ့ UI တန်းရလာတာတော့ မဟုတ်ပါဘူး။ Project ရဲ့ design requirements ကို သေချာမပြောနိုင်ရင် output ကလည်း လွဲနိုင်ပါတယ်။ ကျွန်တော်ကိုယ်တိုင်လည်း ဒီ skills တွေကို ထိထိရောက်ရောက် အသုံးချနိုင်ဖို့ လေ့လာနေဆဲပါ။

## ၅။ ရှေ့ဆက်

- **မသိသေးတာ:** မသိသေးတာတွေကတော့ အများကြီးပေါ့။ အခု လုပ်နေတဲ့ planning, docs, records တွေနဲ့ agent ပြောင်းသွားရင်တောင် လုပ်လက်စကို ဆက်လုပ်နိုင်တဲ့ workflow က quality အနေနဲ့ ကောင်းတဲ့ result ရပေမဲ့ အချိန်တော့ ပေးရပါတယ်။ Agentic coding ကို speed နဲ့ quality နှစ်ခုလုံး ကောင်းအောင် ဘယ်လိုလုပ်ရမလဲဆိုတာ ဆက်လေ့လာနေပါတယ်။

- **နောက်ထပ် လုပ်ချင်တာ:** Claude-Mem လို memory tool လည်း သုံးဖြစ်ပါတယ်။ ဒါပေမဲ့ ကျွန်တော့် workflow အတွက် မျှော်လင့်ထားသလောက် effective မဖြစ်ခဲ့ပါဘူး။ ဒါကြောင့် “Chat session is temporary, repo is the source of truth” ဆိုတဲ့ နိယာမကို အခြေခံထားတဲ့ context transfer system တစ်ခုကို agent အမျိုးမျိုးနဲ့ team အလိုက်ပါ အသုံးချနိုင်အောင် တည်ဆောက်ကြည့်ချင်ပါတယ်။

- **နောက်လူတွေကို အကြံ ၁ ခု:** AI နဲ့ project ဖန်တီးတဲ့အခါ သူရေးပေးတဲ့ tests တွေကို အလွယ်တကူ မယုံပါနဲ့။ ဘာကိုစစ်ထားလဲ ကြည့်ပါ။ UI တွေကိုလည်း သေချာဂဃနဏ စစ်ဆေးပါ။ မိမိအတွက် အသုံးဝင်မယ့် context transfer နည်းလမ်းတစ်ခု တည်ဆောက်အသုံးချကြည့်ပါ။ ကျွန်တော်ကတော့ `Research → Planning → Independent Review → Implementation → Independent Review → Testing → Record` ဆိုတဲ့ loop နဲ့ တည်ဆောက်ကြည့်ဖို့ အကြံပြုချင်ပါတယ်။ ဒါတွေက ကျွန်တော့်အတွေ့အကြုံအရ အကြံပြုတာဖြစ်လို့ တစ်ယောက်နဲ့တစ်ယောက် ကွဲပြားနိုင်ပါတယ်။

## ၆။ ကျေးဇူးတင်လွှာ

ဒီ VibeCode Tour ခရီးစဉ်က ကျွန်တော်တို့လို အခုမှစလေ့လာနေတဲ့သူတွေအတွက် အမှန်တကယ် အထောက်အကူဖြစ်စေခဲ့ပါတယ်။ အဲ့ဒီကရတဲ့ knowledge တွေ၊ experience တွေကိုလည်း ပိုသိအောင်၊ ပိုအသုံးချနိုင်အောင် ဆက်ပြီးကြိုးစား သင်ယူနေပါတယ်။

ဒီခရီးစဉ်ကို မ join မိရင် အခုချိန်အထိ ကျွန်တော်ဟာ ChatGPT web မှာ ရေးချင်တဲ့ idea ကိုပြော၊ code ရေးခိုင်းပြီး VS Code ထဲ ပြန် copy ကူးထည့်နေမိဦးမှာပါပဲ။ ဒီခရီးစဉ်ကနေပဲ “Agentic coding ဆိုတာ structure ကျကျ လုပ်ရတာပါလား၊ AI ကို သေချာထိန်းကျောင်းဖို့ လိုပါလား၊ သူ့ကို ကူညီပေးနိုင်တဲ့ tools, plugins တွေလည်း အများကြီးရှိနေကြတာပဲ” ဆိုတာကို သိခဲ့ရတာပါ။

အဲ့တာကြောင့် ဒီ VibeCode Tour ကို ဦးဆောင်လုပ်ပေးခဲ့တဲ့ အကို ကိုကိုရဲ နဲ့တကွ အကူအညီတွေ၊ knowledge တွေ မျှဝေပေးခဲ့ကြတဲ့ စီနီယာအကိုအမတွေကိုရော၊ ကျွန်တော်တို့ team ထဲမှာ အစစအရာရာ ကူညီပေးခဲ့တဲ့ စီနီယာအမနှစ်ယောက်ကိုရော အားလုံးကို အထူးကျေးဇူးတင်ရှိပါတယ်ခင်ဗျ။

အခုလို ခက်ခဲနေကြတဲ့ကာလမှာ ပညာဒါနလုပ်ပေး၊ မြေတောင်မြှောက်ပေးတယ်ဆိုတာ တကယ်ကို မွန်မြတ်တဲ့အရာပါ။ နောင်များမှာလည်း အခုလို program လေးတွေ ထပ်လုပ်ပေးနိုင်ပါစေလို့ ဆုတောင်းပေးလိုက်ပါတယ်ခင်ဗျ။
