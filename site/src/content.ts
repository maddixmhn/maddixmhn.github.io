export type Lang = "en" | "fa";

export const copy = {
  en: {
    title: "maddix | System designer for automation, AI and infrastructure",
    description:
      "Mohammad Mehrani designs complete systems: websites, n8n automations, AI agents, knowledge bases and the Linux infrastructure they run on.",
    nav: { work: "Work", nebula: "Nebula", join: "Join a project", contact: "Contact", other: "فارسی", otherHref: "/fa/", otherLang: "fa" },
    hero: "I design systems that keep working after I log off.",
    lead: "DevOps taught me what breaks in production. Now I design the whole thing: the site people use, the automations behind it, the knowledge it reads and the servers it runs on.",
    ctaWork: "See the work",
    ctaTalk: "Start a project",
    layers: [
      { name: "Interface", body: "The part people touch. Clinic sites, repair guides and shops that load fast on a phone and get found on Google.", tools: "Astro, React, Vue, ASP.NET" },
      { name: "Automation", body: "Work that no longer needs a person. A form reaches Telegram, a webhook starts a workflow, and a failed step tells someone.", tools: "n8n, Telegram bots, webhooks" },
      { name: "Knowledge", body: "Notes kept in Obsidian, linked so a model can find the right one and show where the answer came from.", tools: "Obsidian, retrieval, agent harnesses, MCP" },
      { name: "Infrastructure", body: "Linux servers and pipelines that deploy the same way every time, and roll back when they should.", tools: "Docker, Kubernetes, GitHub Actions, Terraform" },
    ],
    work: { title: "Selected work", visit: "Visit site", more: "Show more projects", less: "Show fewer projects" },
    nebula: {
      title: "Nebula",
      lead: "Nebula is my long-running project on knowledge and models: what happens when an assistant answers from a vault someone actually maintains, instead of from whatever it remembers.",
      steps: [
        { name: "Write", body: "Notes live in an Obsidian vault with stable links and metadata." },
        { name: "Connect", body: "Links and retrieval decide which notes matter for a question." },
        { name: "Answer", body: "The model replies from those notes and names its sources." },
      ],
      cta: "Build this with me",
    },
    join: {
      title: "Build with me",
      lead: "If you write code and one of these projects interests you, tell me what you would like to work on. I read every request and reply on the contact you leave.",
      projects: ["Nebula and the knowledge model", "Automation library for n8n", "ELON OS agent harness", "Client websites", "Something else"],
      name: "Your name",
      contact: "Email or Telegram",
      github: "GitHub profile (optional)",
      skills: "What you are good at",
      project: "Project",
      message: "What would you like to work on?",
      submit: "Send request",
      sending: "Sending",
      sent: "Request received. I will reply on the contact you gave.",
      failed: "The request was not sent. Your text is still here, so you can try again or email mohammad@iodeck.ir.",
      unavailable: "The form is not connected yet. Email mohammad@iodeck.ir instead.",
    },
    background: {
      title: "Background",
      jobs: [
        { when: "2023 to 2024", where: "ParsPack", what: "Infrastructure technical support" },
        { when: "2018 to 2023", where: "Tajhiz Niroo Zangan (TNZ Oil)", what: "Full-stack developer" },
        { when: "2019 to 2020", where: "Enermonde", what: "Support and maintenance" },
        { when: "2018 to 2019", where: "Sama Samaneh", what: "Software technical expert" },
      ],
    },
    contact: { title: "Have a system that needs designing?", lead: "Send a message from the box in the corner. It reaches me on Telegram, and my reply appears right there.", email: "Email" },
    chat: {
      open: "Open chat",
      close: "Close chat",
      ask: "Ask the assistant",
      message: "Message maddix",
      askHint: "Ask about my work, skills or how to reach me.",
      messageHint: "This goes straight to my Telegram. Keep this tab open to see the reply, or leave a contact.",
      input: "Write here",
      name: "Your name (optional)",
      reply: "Email or Telegram (optional)",
      send: "Send",
      sent: "Sent. I will reply here.",
      failed: "Not sent. Check your connection and try again.",
      noAi: "The assistant is unavailable right now. Use the message tab instead.",
      you: "You",
      offline: "Chat is not connected yet. Email mohammad@iodeck.ir.",
    },
    footer: "Mohammad Mehrani, Tehran",
  },
  fa: {
    title: "maddix | طراح سیستم، اتوماسیون، هوش مصنوعی و زیرساخت",
    description:
      "محمد مهرانی سیستم‌های کامل طراحی می‌کند: وب‌سایت، اتوماسیون n8n، عامل هوش مصنوعی، پایگاه دانش و زیرساخت لینوکسی که همهٔ این‌ها رویش اجرا می‌شود.",
    nav: { work: "نمونه‌کارها", nebula: "نبولا", join: "همکاری", contact: "تماس", other: "English", otherHref: "/", otherLang: "en" },
    hero: "سیستم‌هایی طراحی می‌کنم که وقتی من نیستم هم کار می‌کنند.",
    lead: "دواپس به من یاد داد چه چیزهایی در محیط واقعی خراب می‌شوند. حالا کل سیستم را طراحی می‌کنم: سایتی که مردم می‌بینند، اتوماسیون پشت آن، دانشی که از آن می‌خواند و سروری که رویش اجرا می‌شود.",
    ctaWork: "دیدن نمونه‌کارها",
    ctaTalk: "شروع پروژه",
    layers: [
      { name: "رابط کاربری", body: "بخشی که مردم با آن کار می‌کنند: سایت مطب، راهنمای تعمیر و فروشگاهی که روی موبایل سریع باز می‌شود و در گوگل پیدا می‌شود.", tools: "Astro، React، Vue، ASP.NET" },
      { name: "اتوماسیون", body: "کارهایی که دیگر به آدم نیاز ندارند. فرم به تلگرام می‌رسد، وبهوک یک گردش‌کار را راه می‌اندازد و اگر مرحله‌ای شکست بخورد، کسی خبردار می‌شود.", tools: "n8n، ربات تلگرام، وبهوک" },
      { name: "دانش", body: "یادداشت‌هایی در Obsidian که طوری به هم لینک شده‌اند که مدل بتواند یادداشت درست را پیدا کند و بگوید جوابش از کجا آمده.", tools: "Obsidian، بازیابی اطلاعات، هارنس عامل، MCP" },
      { name: "زیرساخت", body: "سرورهای لینوکسی و پایپ‌لاین‌هایی که هر بار یک‌جور دیپلوی می‌کنند و وقتی لازم باشد به نسخهٔ قبل برمی‌گردند.", tools: "Docker، Kubernetes، GitHub Actions، Terraform" },
    ],
    work: { title: "نمونه‌کارهای منتخب", visit: "مشاهدهٔ سایت", more: "نمایش پروژه‌های بیشتر", less: "نمایش کمتر" },
    nebula: {
      title: "نبولا",
      lead: "نبولا پروژهٔ بلندمدت من دربارهٔ دانش و مدل‌هاست: اینکه دستیار به‌جای آنچه از حفظ دارد، از پایگاه دانشی جواب بدهد که کسی واقعاً نگهداری‌اش می‌کند.",
      steps: [
        { name: "نوشتن", body: "یادداشت‌ها با لینک و متادیتای پایدار در Obsidian نگه داشته می‌شوند." },
        { name: "اتصال", body: "لینک‌ها و بازیابی مشخص می‌کنند کدام یادداشت به سؤال مربوط است." },
        { name: "پاسخ", body: "مدل از روی همان یادداشت‌ها جواب می‌دهد و منبعش را می‌گوید." },
      ],
      cta: "با هم بسازیمش",
    },
    join: {
      title: "با من بساز",
      lead: "اگر کدنویسی می‌کنی و یکی از این پروژه‌ها برایت جذاب است، بگو دوست داری روی چه کاری وقت بگذاری. همهٔ درخواست‌ها را می‌خوانم و از راهی که گذاشته‌ای جواب می‌دهم.",
      projects: ["نبولا و مدل دانش", "کتابخانهٔ اتوماسیون n8n", "هارنس عامل ELON OS", "سایت‌های مشتریان", "موضوع دیگر"],
      name: "نام شما",
      contact: "ایمیل یا تلگرام",
      github: "پروفایل GitHub (اختیاری)",
      skills: "در چه کارهایی خوب هستی؟",
      project: "پروژه",
      message: "دوست داری روی چه چیزی کار کنی؟",
      submit: "ارسال درخواست",
      sending: "در حال ارسال",
      sent: "درخواستت رسید. از راهی که گذاشته‌ای جواب می‌دهم.",
      failed: "درخواست ارسال نشد. متنت همین‌جا مانده؛ دوباره امتحان کن یا به mohammad@iodeck.ir ایمیل بزن.",
      unavailable: "فرم هنوز وصل نشده است. لطفاً به mohammad@iodeck.ir ایمیل بزن.",
    },
    background: {
      title: "سوابق",
      jobs: [
        { when: "۲۰۲۳ تا ۲۰۲۴", where: "پارس‌پک", what: "پشتیبان فنی زیرساخت" },
        { when: "۲۰۱۸ تا ۲۰۲۳", where: "تجهیز نیرو زنگان (TNZ Oil)", what: "توسعه‌دهندهٔ فول‌استک" },
        { when: "۲۰۱۹ تا ۲۰۲۰", where: "انرموند", what: "پشتیبانی و نگهداری سرویس" },
        { when: "۲۰۱۸ تا ۲۰۱۹", where: "سما سامانه", what: "کارشناس فنی نرم‌افزار" },
      ],
    },
    contact: { title: "سیستمی داری که باید طراحی شود؟", lead: "از کادر گوشهٔ صفحه پیام بفرست. پیامت در تلگرام به من می‌رسد و جوابم همان‌جا نمایش داده می‌شود.", email: "ایمیل" },
    chat: {
      open: "باز کردن گفتگو",
      close: "بستن گفتگو",
      ask: "پرسش از دستیار",
      message: "پیام به maddix",
      askHint: "دربارهٔ کارها، مهارت‌ها یا راه تماس با من بپرس.",
      messageHint: "این پیام مستقیم به تلگرامم می‌رسد. برای دیدن جواب این صفحه را باز نگه دار یا راه تماس بگذار.",
      input: "اینجا بنویس",
      name: "نام (اختیاری)",
      reply: "ایمیل یا تلگرام (اختیاری)",
      send: "ارسال",
      sent: "ارسال شد. جواب را همین‌جا می‌بینی.",
      failed: "ارسال نشد. اتصال را بررسی کن و دوباره امتحان کن.",
      noAi: "دستیار الان در دسترس نیست. از بخش پیام استفاده کن.",
      you: "شما",
      offline: "گفتگو هنوز وصل نشده است. به mohammad@iodeck.ir ایمیل بزن.",
    },
    footer: "محمد مهرانی، تهران",
  },
} as const;

export type Copy = (typeof copy)[Lang];

type Text = Record<Lang, string>;

export interface Project {
  id: string;
  name: Text;
  url?: string;
  host?: string;
  kind?: Text;
  note?: Text;
}

export const featured: Project[] = [
  {
    id: "drkimiah",
    name: { en: "Dr Kimia Habibi", fa: "دکتر کیمیا حبیبی" },
    url: "https://drkimiah.ir",
    host: "drkimiah.ir",
    kind: { en: "Physiotherapy and physical medicine, Robat Karim", fa: "فیزیوتراپی و طب فیزیکی در رباط‌کریم" },
    note: { en: "A practice website where patients can learn about the clinic and find their way to it.", fa: "وب‌سایت مطب که بیمار از آن با خدمات و راه رسیدن به مطب آشنا می‌شود." },
  },
  {
    id: "bahartamir",
    name: { en: "Bahar System", fa: "بهار سیستم" },
    url: "https://bahartamir.com",
    host: "bahartamir.com",
    kind: { en: "Car audio and monitor repair", fa: "تعمیر مانیتور و سیستم صوتی خودرو" },
    note: { en: "Saeed Bahar's documented repair cases and troubleshooting guides, connected to service intake.", fa: "تجربه‌های مستند تعمیر و راهنماهای عیب‌یابی سعید بهار، متصل به پذیرش خدمات." },
  },
  {
    id: "shiktak",
    name: { en: "Shiktak", fa: "شیک‌تک" },
    url: "https://shiktak.com",
    host: "shiktak.com",
    kind: { en: "Print-on-demand streetwear store", fa: "فروشگاه پوشاک با چاپ سفارشی" },
    note: { en: "Original artwork on tees, hoodies and caps, with PayPal and Stripe checkout and worldwide shipping.", fa: "طرح‌های اورجینال روی تی‌شرت، هودی و کلاه، با پرداخت PayPal و Stripe و ارسال جهانی." },
  },
];

const same = (value: string): Text => ({ en: value, fa: value });

export const more: Project[] = [
  { id: "arx", name: same("ARX AI"), url: "https://arxai.vercel.app", note: { en: "AI workspace you run with your hands, with a live globe and 3D anatomy", fa: "محیط کار هوشمند با کنترل دست، کرهٔ زنده و آناتومی سه‌بعدی" } },
  { id: "valahamrah", name: { en: "Vala Hamrah", fa: "والا همراه" }, url: "https://valahamrah.com", note: { en: "Marketplace for premium SIM numbers", fa: "بازار خرید و فروش سیم‌کارت رند" } },
  { id: "baharsystem", name: { en: "Bahar System repair centre", fa: "مرکز تعمیرات بهار سیستم" }, url: "https://baharsystem.com", note: { en: "Car monitor and stereo repair in Tehran", fa: "تعمیر مانیتور و پخش خودرو در تهران" } },
  { id: "zabtava", name: { en: "Zabt Ava", fa: "ضبط آوا" }, url: "https://zabtava.com", note: { en: "Car audio and video installation", fa: "نصب و تعمیر سیستم صوتی و تصویری خودرو" } },
  { id: "iodeckevolution", name: same("IODECK Evolution"), url: "https://io-deck-evolution.vercel.app", note: { en: "Persian-first AI chat with REST and MCP access", fa: "چت هوش مصنوعی فارسی با دسترسی REST و MCP" } },
  { id: "knowledge", name: same("IODECK Knowledge Atlas"), url: "https://iodeck-knowledge.vercel.app", note: { en: "A knowledge vault you can explore as a map", fa: "پایگاه دانشی که مثل نقشه گشته می‌شود" } },
  { id: "tradelab", name: same("TradeLab"), url: "https://trade-lab-terminal.vercel.app", note: { en: "Charts, indicators and a research desk", fa: "نمودار، اندیکاتور و میز تحقیق برای معامله‌گرها" } },
  { id: "samanjb", name: { en: "Saman Jahanbakhsh", fa: "سامان جهانبخش" }, url: "https://samanjb.com", note: { en: "Portfolio of a painter and illustrator", fa: "نمونه‌کار یک نقاش و تصویرگر" } },
  { id: "drmehrani", name: { en: "Dr Abolghasem Mehrani", fa: "دکتر ابوالقاسم مهرانی" }, url: "https://drmehrani.ir", note: { en: "General practitioner in Tehran", fa: "پزشک عمومی در تهران" } },
  { id: "drsam", name: same("Dr. Picasso"), url: "https://drsam-roan.vercel.app", note: { en: "German site for an aesthetic practice", fa: "سایت آلمانی یک مطب زیبایی" } },
  { id: "soea", name: same("SOEA Laboratory"), url: "https://soeaunigovir.vercel.app", note: { en: "Security architecture lab and maturity assessment", fa: "آزمایشگاه معماری امنیت و ارزیابی بلوغ" } },
  { id: "faran", name: { en: "Faran Digital University", fa: "دانشگاه دیجیتال فاران" }, url: "https://faran-mu.vercel.app", note: { en: "University portal and student desk", fa: "پورتال دانشگاه و میز دانشجو" } },
  { id: "soleimani", name: same("Dr Soleimani Evaluator"), url: "https://dr-soleimani-evaluator.vercel.app", note: { en: "System performance evaluation and capacity planning", fa: "ارزیابی کارایی سیستم و برنامه‌ریزی ظرفیت" } },
  { id: "tahabarber", name: { en: "Taha Barbershop", fa: "آرایشگاه طاها" }, url: "https://tahabarbershop.vercel.app", note: { en: "Barbershop with phone booking", fa: "آرایشگاه مردانه با نوبت تلفنی" } },
  { id: "malavan", name: { en: "Malavan Bandar Anzali", fa: "ملوان بندرانزلی" }, url: "https://malavan.ir", note: { en: "News and results for the football club", fa: "خبر و نتایج باشگاه فوتبال ملوان" } },
  { id: "surinsf", name: { en: "Surin Sanat Farzan", fa: "سورین صنعت فرزان" }, url: "https://surinsf.com", note: { en: "Industrial electrical and automation supplier", fa: "تأمین تجهیزات برق صنعتی و اتوماسیون" } },
  { id: "tehransuzuki", name: { en: "Tehran Suzuki", fa: "تهران سوزوکی" }, url: "https://tehransuzuki.ir", note: { en: "Suzuki Vitara service centre", fa: "مرکز خدمات سوزوکی ویتارا" } },
  { id: "alefparvaz", name: { en: "Alef Parvaz", fa: "الف پرواز" }, url: "https://alefparvaz.com", note: { en: "Visa and travel document guide", fa: "راهنمای ویزا و مدارک سفر" } },
  { id: "iodeck", name: same("IODECK"), url: "https://iodeck.ir", note: { en: "Web design, platforms and Android apps", fa: "طراحی وب، پلتفرم و اپ اندروید" } },
  { id: "kurtviana", name: same("Kurt Viana Transportes"), url: "https://kurtviana.com", note: { en: "Transport and logistics in Brazil", fa: "حمل‌ونقل و لجستیک در برزیل" } },
  { id: "panahyar", name: same("Panahyar"), url: "https://pyar-phi.vercel.app", note: { en: "Managing an immigration journey", fa: "مدیریت مسیر مهاجرت" } },
  { id: "balerion", name: same("Balerion"), url: "https://dashyar.vercel.app", note: { en: "Template for a software studio", fa: "قالب استودیوی نرم‌افزار" } },
  { id: "dreamfyre", name: same("Dreamfyre"), url: "https://vermitor.vercel.app", note: { en: "Portfolio template", fa: "قالب نمونه‌کار" } },
  { id: "maddixtools", name: same("Maddix Tools"), url: "https://maddixtools.vercel.app", note: { en: "IP and domain checks", fa: "ابزار بررسی IP و دامنه" } },
  { id: "baharaudio", name: same("BaharAudio"), note: { en: "Car audio and video", fa: "صوت و تصویر خودرو" } },
];

type Role = { when: Text; title: Text; org: Text; points: Record<Lang, string[]> };
export const resume = {
  eyebrow: { en: "03 — Resume", fa: "۰۳ — رزومه" },
  title: { en: "Experience", fa: "سابقه" },
  summary: {
    en: "DevOps engineer and system designer based in Tehran. Since 2018 I have worked across infrastructure support, full-stack development and production operations. Today I design complete systems: the sites people use, the automations and AI agents behind them, and the Linux and cloud infrastructure they run on, with security considered from the first commit.",
    fa: "مهندس DevOps و طراح سیستم در تهران. از سال ۱۳۹۷ در پشتیبانی زیرساخت، توسعهٔ فول‌استک و عملیات production کار کرده‌ام. حالا کل سیستم را طراحی می‌کنم: سایتی که مردم با آن کار می‌کنند، اتوماسیون‌ها و ایجنت‌های هوش مصنوعی پشت آن، و زیرساخت لینوکس و ابری که رویش اجرا می‌شود، با امنیتی که از اولین commit در نظر گرفته شده.",
  },
  rolesTitle: { en: "Work history", fa: "سوابق کاری" },
  roles: [
    {
      when: { en: "2020 to now", fa: "۱۳۹۹ تا امروز" },
      title: { en: "DevOps engineer and system designer", fa: "مهندس DevOps و طراح سیستم" },
      org: { en: "Freelance and IODECK studio", fa: "فریلنس و استودیو IODECK" },
      points: {
        en: [
          "Designed multi-stage CI/CD pipelines with quality gates, rollback and audit trails.",
          "Built and hardened container platforms with policy enforcement, runtime controls and image scanning.",
          "Set up metrics, logs and alerts so failures are seen and fixed sooner.",
          "Automated infrastructure with Terraform and Ansible across bare metal, VPS and managed cloud.",
          "Delivered more than 25 client sites, from clinics and repair centres to stores and logistics companies.",
          "Builds n8n automations, Telegram bots and AI agents that answer from maintained knowledge bases.",
        ],
        fa: [
          "طراحی پایپ‌لاین‌های چندمرحله‌ای CI/CD با گیت کیفیت، امکان بازگشت و ثبت تغییرات.",
          "ساخت و مقاوم‌سازی پلتفرم‌های کانتینری با سیاست امنیتی، کنترل زمان اجرا و اسکن ایمیج.",
          "راه‌اندازی متریک، لاگ و هشدار تا خطاها زودتر دیده و رفع شوند.",
          "خودکارسازی زیرساخت با Terraform و Ansible روی سرور فیزیکی، VPS و کلاد.",
          "تحویل بیش از ۲۵ سایت برای مشتری‌ها، از مطب و تعمیرگاه تا فروشگاه و شرکت حمل‌ونقل.",
          "ساخت اتوماسیون n8n، ربات تلگرام و ایجنت‌هایی که از پایگاه دانش جواب می‌دهند.",
        ],
      },
    },
    {
      when: { en: "May 2023 to now", fa: "اردیبهشت ۱۴۰۲ تا امروز" },
      title: { en: "Infrastructure technical support", fa: "پشتیبان فنی زیرساخت" },
      org: { en: "ParsPack (Abrha), Tehran", fa: "پارس‌پک (ابرها)، تهران" },
      points: {
        en: ["Technical support for hosting, cloud servers and infrastructure services.", "Troubleshooting Linux, networking and DNS issues for customers."],
        fa: ["پشتیبانی فنی سرویس‌های هاستینگ، سرور ابری و زیرساخت.", "رفع مشکل لینوکس، شبکه و DNS برای مشتری‌ها."],
      },
    },
    {
      when: { en: "Jun 2018 to Mar 2023", fa: "۱۳۹۷ تا ۱۴۰۲" },
      title: { en: "Full-stack developer", fa: "توسعه‌دهندهٔ فول‌استک" },
      org: { en: "Tajhiz Niroo Zangan (TNZ Oil), Tehran", fa: "تجهیز نیروی زنگان، تهران" },
      points: { en: ["Full-stack development and delivery of internal platforms."], fa: ["توسعه و تحویل پلتفرم‌های داخلی به‌صورت فول‌استک."] },
    },
    {
      when: { en: "Feb 2019 to Apr 2020", fa: "۱۳۹۷ تا ۱۳۹۹" },
      title: { en: "Support and maintenance", fa: "پشتیبانی و نگهداری" },
      org: { en: "Enermonde, Tehran", fa: "انرمانده، تهران" },
      points: { en: ["Support, maintenance and service continuity."], fa: ["پشتیبانی، نگهداری و پایداری سرویس."] },
    },
    {
      when: { en: "Jun 2018 to Nov 2019", fa: "۱۳۹۷ تا ۱۳۹۸" },
      title: { en: "Software technical expert", fa: "کارشناس فنی نرم‌افزار" },
      org: { en: "Sama Samaneh, Tehran", fa: "سما سامانه، تهران" },
      points: { en: ["Software development and technical operations."], fa: ["توسعهٔ نرم‌افزار و عملیات فنی."] },
    },
  ] as Role[],
  skillsTitle: { en: "Skills", fa: "مهارت‌ها" },
  skills: [
    { name: { en: "DevOps and cloud", fa: "DevOps و کلاد" }, items: ["Docker", "Kubernetes", "Helm", "GitHub Actions", "GitLab CI", "Argo CD", "Terraform", "Ansible", "AWS", "Azure", "Cloudflare", "Vercel"] },
    { name: { en: "Observability and operations", fa: "مانیتورینگ و عملیات" }, items: ["Prometheus", "Grafana", "Loki", "Uptime Kuma", "Linux", "Nginx", "PostgreSQL", "Redis"] },
    { name: { en: "Programming", fa: "برنامه‌نویسی" }, items: ["Go", "Python", "TypeScript", "JavaScript", "Bash", "React", "Next.js", "Astro", "Vue", "ASP.NET"] },
    { name: { en: "Automation and AI", fa: "اتوماسیون و هوش مصنوعی" }, items: ["n8n", "Telegram bots", "Webhooks", "MCP", "Agent harnesses", "Obsidian knowledge bases", "Retrieval"] },
    { name: { en: "Security and hardening", fa: "امنیت و مقاوم‌سازی" }, items: ["Firewalls", "WireGuard", "Cloudflare Tunnel", "Vault", "Secrets management", "Image scanning", "Runtime policy"] },
    { name: { en: "Penetration testing", fa: "تست نفوذ" }, items: ["Kali Linux", "Nmap", "Burp Suite", "OWASP Top 10", "Metasploit", "Wireshark"] },
    { name: { en: "Forensics and incident response", fa: "فارنزیک و پاسخ به حادثه" }, items: ["Log analysis", "Disk and memory imaging", "Autopsy", "Volatility", "Timeline reconstruction"] },
  ],
  eduTitle: { en: "Education and languages", fa: "تحصیلات و زبان" },
  edu: [
    { what: { en: "MSc Computer Science, computer networks", fa: "کارشناسی ارشد علوم کامپیوتر، گرایش شبکه" }, where: { en: "Faran Mehr University, since 2023", fa: "دانشگاه فاران مهر، از ۱۴۰۲" } },
    { what: { en: "BSc Computer Science, software", fa: "کارشناسی علوم کامپیوتر، گرایش نرم‌افزار" }, where: { en: "Faran Mehr University, 2017 to 2023", fa: "دانشگاه فاران مهر، ۱۳۹۶ تا ۱۴۰۲" } },
    { what: { en: "English and Spanish, professional. Persian, native.", fa: "انگلیسی و اسپانیایی در سطح حرفه‌ای، فارسی زبان مادری." }, where: { en: "Languages", fa: "زبان‌ها" } },
  ],
  pdf: { en: "Download resume (PDF)", fa: "دانلود رزومه (PDF)" },
};

