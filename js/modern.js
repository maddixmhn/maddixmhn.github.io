(function () {
  const dict = {
    en: {
      nav_about: "About",
      nav_skills: "Skills",
      nav_experience: "Experience",
      nav_education: "Education",
      nav_projects: "Projects",
      nav_portfolio: "Portfolio",
      nav_certs: "Certifications",
      nav_report: "GR",
      nav_contact: "Contact",
      hero_eyebrow: "DevOps Engineer | Platform & Cloud",
      hero_title: "I build fast, secure, and reliable cloud platforms.",
      hero_desc:
        "maddix with hands-on experience in CI/CD, Kubernetes, infrastructure automation, observability, and production-grade Linux environments.",
      hero_resume: "Download Resume",
      hero_hire: "Hire Me",
      hero_chip: "Available for remote contracts",
      meta_location: "Tehran, Iran",
      meta_langs: "English | Spanish | Persian",
      about_title: "About Me",
      about_p1:
        "I focus on improving software delivery quality by designing dependable deployment workflows, secure infrastructure, and scalable cloud services. My core strengths include automation, cross-team collaboration, and incident-resistant platform design.",
      about_p2:
        "I have practical experience with Linux systems, GitOps-style workflows, container platforms, and infrastructure as code across modern cloud environments.",
      quick_title: "Quick Facts",
      quick_role: "Role",
      quick_role_val: "DevOps Engineer",
      quick_exp: "Experience",
      quick_exp_val: "Production Platforms",
      quick_focus: "Focus",
      quick_focus_val: "CI/CD, K8s, Cloud, Security",
      skills_title: "Core Skills",
      skills_desc: "Tools and capabilities used in real-world delivery pipelines.",
      gate_eyebrow: "01 — Mohammad Mehrani",
      gate_role: "DevOps engineer · System designer · Security",
      gate_desc: "I design, build and run complete systems: the site people use, the automation and AI behind it, the servers under it and the security around it.",
      gate_btn_resume: "Read the resume",
      gate_btn_work: "See the projects",
      sg_devops: "DevOps and cloud", sg_ops: "Observability and operations", sg_code: "Programming", sg_ai: "Automation and AI",
      sg_sec: "Security and hardening", sg_pentest: "Penetration testing", sg_forensics: "Forensics and incident response",
      exp_0_period: "2020 - Present", exp_0_company: "Freelance and IODECK studio", exp_0_role: "DevOps Engineer and System Designer",
      exp_0_p1: "Designed multi-stage CI/CD pipelines with quality gates, rollback and audit trails.",
      exp_0_p2: "Built and hardened container platforms with policy enforcement, runtime controls and image scanning.",
      exp_0_p3: "Set up metrics, logs and alerts so failures are seen and fixed sooner.",
      exp_0_p4: "Automated infrastructure with Terraform and Ansible across bare metal, VPS and managed cloud.",
      exp_0_p5: "Delivered more than 25 client sites, from clinics and repair centres to stores and logistics companies.",
      exp_0_p6: "Built ARX AI, n8n automations, Telegram bots and AI agents that answer from maintained knowledge bases.",
      skill_1: "DevOps Engineering",
      skill_2: "Kubernetes & Containers",
      skill_3: "CI/CD Pipelines",
      skill_4: "Cloud (AWS / Azure / GCP)",
      skill_5: "Terraform / IaC",
      skill_6: "Monitoring & Observability",
      exp_title: "Work Experience",
      exp_desc: "Professional history in infrastructure, support, and software delivery.",
      exp_1_period: "May 2023 - Present",
      exp_1_company: "ParsPack",
      exp_1_role: "Infrastructure Technical Support",
      exp_1_text: "PARSPACK (ABRHA), Tehran, Iran - technical support for infrastructure services and cloud operations.",
      exp_2_period: "June 2018 - March 2023",
      exp_2_company: "Tajhiz Niroo Zangan (TNZ Oil)",
      exp_2_role: "Full Stack Developer",
      exp_2_text: "Tajhiz Niroo Zangan (TNZ Oil), Tehran, Iran - full stack development and platform delivery.",
      exp_3_period: "February 2019 - April 2020",
      exp_3_company: "Enermonde",
      exp_3_role: "Support and Maintenance Services",
      exp_3_text: "Enermonde Co., Tehran, Iran - support, maintenance, and service continuity.",
      exp_4_period: "June 2018 - November 2019",
      exp_4_company: "Sama Samaneh",
      exp_4_role: "Software Technical Expert",
      exp_4_text: "Sama Samaneh Co., Tehran, Iran - software development and technical operations.",
      edu_title: "Education",
      edu_desc: "Academic background and formal education records.",
      edu_1_period: "Since 2023",
      edu_1_school: "Faran Mehr University",
      edu_1_degree: "Master's Degree in Computer Science",
      edu_1_text: "Branch: Computer Networks | GPA: 18",
      edu_2_period: "2017 - 2023",
      edu_2_school: "Faran Mehr University",
      edu_2_degree: "Bachelor's Degree in Computer Science",
      edu_2_text: "Branch: Software | GPA: 15",
      edu_3_period: "2008 - 2009",
      edu_3_school: "Rayan Kashiha",
      edu_3_degree: "Diploma in Science",
      edu_3_text: "GPA: 13",
      wp_title: "WordPress Projects",
      wp_desc: "Websites designed and delivered with WordPress.",
      projects_title: "Selected Work",
      projects_desc: "Snapshots of infrastructure and engineering delivery work.",
      project_1_title: "Cloud Migration Pipeline",
      project_1_desc: "Multi-stage deployment with quality gates, rollback strategy, and audit trails.",
      project_2_title: "Container Platform Hardening",
      project_2_desc: "Security policy enforcement, runtime controls, and image scanning integration.",
      project_3_title: "Observability Stack",
      project_3_desc: "Metrics, logs, alerts, and dashboards to reduce MTTR and improve reliability.",
      certs_title: "Certifications",
      certs_desc: "Recent certifications and training records.",
      certs_prev: "Previous certificate",
      certs_next: "Next certificate",
      certs_close: "Close viewer",
      contact_title: "Contact",
      contact_desc: "For collaboration, consulting, or full-time opportunities, send a message.",
      form_name: "Name",
      form_email: "Email",
      form_subject: "Subject",
      form_message: "Message",
      form_send: "Send Message",
      ph_name: "Your name",
      ph_email: "Your email",
      ph_subject: "Subject",
      ph_message: "Write your message",
      reach_title: "Reach Me",

      support_title: "Financial Support",
      support_wallet: "SEND USDT TRC20",
      nav_report: "GR",
      report_title: "GitHub Report",
      report_desc: "Comprehensive overview of open source activity and contribution metrics.",
      report_overview: "Account Overview",
      report_contributions: "Contribution Activity (Last 30 Days)",
      report_languages: "Language Breakdown",
      report_activity: "Recent Activity",
      report_focused: "Focus Areas",
      report_totalStars: "Total Stars",
      report_totalForks: "Total Forks",
      report_totalRepos: "Public Repos",
      report_followers: "Followers",
      report_following: "Following",
      report_pullRequests: "Pull Requests",
      report_issues: "Issues",
      report_lastYear: "Year Contribs",
      report_noActivity: "No activity in the last 30 days.",
      portfolio_title: "Portfolio",
      portfolio_desc: "Platforms, websites and applications designed and delivered.",
      portfolio_coming: "Coming Soon",
      portfolio_offline: "Temporarily Offline",
      portfolio_loading: "Loading website...",
      portfolio_blocked: "Site blocked iframe, opening in new tab..."
    },
    fa: {
      nav_about: "\u062f\u0631\u0628\u0627\u0631\u0647 \u0645\u0646",
      nav_skills: "\u0645\u0647\u0627\u0631\u062a \u0647\u0627",
      nav_experience: "\u0633\u0648\u0627\u0628\u0642 \u0634\u063a\u0644\u06cc",
      nav_education: "\u0633\u0648\u0627\u0628\u0642 \u062a\u062d\u0635\u06cc\u0644\u06cc",
      nav_projects: "\u067e\u0631\u0648\u0698\u0647 \u0647\u0627",
      nav_portfolio: "\u0646\u0645\u0648\u0646\u0647 \u06a9\u0627\u0631\u0647\u0627",
      nav_certs: "\u06af\u0648\u0627\u0647\u06cc\u0646\u0627\u0645\u0647 \u0647\u0627",
      nav_report: "GR",
      nav_contact: "\u062a\u0645\u0627\u0633",
      hero_eyebrow: "\u0645\u0647\u0646\u062f\u0633 \u062f\u0648\u0627\u067e\u0633 | \u067e\u0644\u062a\u0641\u0631\u0645 \u0648 \u06a9\u0644\u0648\u062f",
      hero_title: "\u0645\u0646 \u067e\u0644\u062a\u0641\u0631\u0645 \u0647\u0627\u06cc \u0633\u0631\u06cc\u0639\u060c \u0627\u0645\u0646 \u0648 \u067e\u0627\u06cc\u062f\u0627\u0631 \u0645\u06cc \u0633\u0627\u0632\u0645.",
      hero_desc:
        "\u0645\u062d\u0645\u062f \u0645\u0647\u0631\u0627\u0646\u06cc \u0628\u0627 \u062a\u062c\u0631\u0628\u0647 \u0639\u0645\u0644\u06cc \u062f\u0631 CI/CD\u060c \u06a9\u0648\u0628\u0631\u0646\u062a\u06cc\u0632\u060c \u0627\u062a\u0648\u0645\u0627\u0633\u06cc\u0648\u0646 \u0632\u06cc\u0631\u0633\u0627\u062e\u062a\u060c \u0645\u0627\u0646\u06cc\u062a\u0648\u0631\u06cc\u0646\u06af \u0648 \u0645\u062f\u06cc\u0631\u06cc\u062a \u0645\u062d\u06cc\u0637 \u0647\u0627\u06cc \u0644\u06cc\u0646\u0648\u06a9\u0633\u06cc \u062f\u0631 \u0645\u0642\u06cc\u0627\u0633 \u0648\u0627\u0642\u0639\u06cc.",
      hero_resume: "\u062f\u0627\u0646\u0644\u0648\u062f \u0631\u0632\u0648\u0645\u0647",
      hero_hire: "\u0647\u0645\u06a9\u0627\u0631\u06cc \u0628\u0627 \u0645\u0646",
      hero_chip: "\u0622\u0645\u0627\u062f\u0647 \u0647\u0645\u06a9\u0627\u0631\u06cc \u0631\u06cc\u0645\u0648\u062a",
      meta_location: "\u062a\u0647\u0631\u0627\u0646\u060c \u0627\u06cc\u0631\u0627\u0646",
      meta_langs: "\u0641\u0627\u0631\u0633\u06cc | \u0627\u0646\u06af\u0644\u06cc\u0633\u06cc | \u0627\u0633\u067e\u0627\u0646\u06cc\u0627\u06cc\u06cc",
      about_title: "\u062f\u0631\u0628\u0627\u0631\u0647 \u0645\u0646",
      about_p1:
        "\u062a\u0645\u0631\u06a9\u0632 \u0645\u0646 \u0631\u0648\u06cc \u0628\u0647\u0628\u0648\u062f \u06a9\u06cc\u0641\u06cc\u062a \u062a\u062d\u0648\u06cc\u0644 \u0646\u0631\u0645 \u0627\u0641\u0632\u0627\u0631 \u0628\u0627 \u0637\u0631\u0627\u062d\u06cc \u0641\u0631\u0627\u06cc\u0646\u062f\u0647\u0627\u06cc \u0627\u0633\u062a\u0642\u0631\u0627\u0631 \u0642\u0627\u0628\u0644 \u0627\u0639\u062a\u0645\u0627\u062f\u060c \u0632\u06cc\u0631\u0633\u0627\u062e\u062a \u0627\u0645\u0646 \u0648 \u0633\u0631\u0648\u06cc\u0633 \u0647\u0627\u06cc \u0627\u0628\u0631\u06cc \u0645\u0642\u06cc\u0627\u0633 \u067e\u0630\u06cc\u0631 \u0627\u0633\u062a. \u0646\u0642\u0627\u0637 \u0642\u0648\u062a \u0645\u0646 \u0627\u062a\u0648\u0645\u0627\u0633\u06cc\u0648\u0646\u060c \u0647\u0645\u06a9\u0627\u0631\u06cc \u062a\u06cc\u0645\u06cc \u0648 \u0637\u0631\u0627\u062d\u06cc \u067e\u0644\u062a\u0641\u0631\u0645 \u0645\u0642\u0627\u0648\u0645 \u062f\u0631 \u0628\u0631\u0627\u0628\u0631 \u062e\u0637\u0627 \u0627\u0633\u062a.",
      about_p2:
        "\u062a\u062c\u0631\u0628\u0647 \u0639\u0645\u0644\u06cc \u0645\u0646 \u0634\u0627\u0645\u0644 \u0633\u06cc\u0633\u062a\u0645 \u0647\u0627\u06cc \u0644\u06cc\u0646\u0648\u06a9\u0633\u06cc\u060c \u06af\u0631\u062f\u0634 \u06a9\u0627\u0631 GitOps\u060c \u067e\u0644\u062a\u0641\u0631\u0645 \u0647\u0627\u06cc \u06a9\u0627\u0646\u062a\u06cc\u0646\u0631\u06cc \u0648 \u0632\u06cc\u0631\u0633\u0627\u062e\u062a \u0628\u0647 \u0639\u0646\u0648\u0627\u0646 \u06a9\u062f \u062f\u0631 \u0645\u062d\u06cc\u0637 \u0647\u0627\u06cc \u0627\u0628\u0631\u06cc \u0645\u062f\u0631\u0646 \u0627\u0633\u062a.",
      quick_title: "\u0627\u0637\u0644\u0627\u0639\u0627\u062a \u0633\u0631\u06cc\u0639",
      quick_role: "\u0639\u0646\u0648\u0627\u0646",
      quick_role_val: "\u0645\u0647\u0646\u062f\u0633 \u062f\u0648\u0627\u067e\u0633",
      quick_exp: "\u062a\u062c\u0631\u0628\u0647",
      quick_exp_val: "\u067e\u0644\u062a\u0641\u0631\u0645 \u0647\u0627\u06cc \u0639\u0645\u0644\u06cc\u0627\u062a\u06cc",
      quick_focus: "\u062a\u0645\u0631\u06a9\u0632",
      quick_focus_val: "CI/CD\u060c \u06a9\u0648\u0628\u0631\u0646\u062a\u06cc\u0632\u060c \u06a9\u0644\u0648\u062f\u060c \u0627\u0645\u0646\u06cc\u062a",
      skills_title: "\u0645\u0647\u0627\u0631\u062a \u0647\u0627\u06cc \u06a9\u0644\u06cc\u062f\u06cc",
      skills_desc: "\u0627\u0628\u0632\u0627\u0631\u0647\u0627 \u0648 \u062a\u0648\u0627\u0646\u0645\u0646\u062f\u06cc \u0647\u0627\u06cc\u06cc \u06a9\u0647 \u062f\u0631 \u067e\u0631\u0648\u0698\u0647 \u0647\u0627\u06cc \u0648\u0627\u0642\u0639\u06cc \u0627\u0633\u062a\u0641\u0627\u062f\u0647 \u0645\u06cc \u06a9\u0646\u0645.",
      gate_eyebrow: "۰۱ — محمد مهرانی",
      gate_role: "مهندس DevOps · طراح سیستم · امنیت",
      gate_desc: "سیستم کامل طراحی می‌کنم، می‌سازم و نگه می‌دارم: سایتی که مردم با آن کار می‌کنند، اتوماسیون و هوش مصنوعی پشت آن، سرورهای زیر آن و امنیت دور آن.",
      gate_btn_resume: "دیدن رزومه",
      gate_btn_work: "دیدن پروژه‌ها",
      sg_devops: "DevOps و کلاد", sg_ops: "مانیتورینگ و عملیات", sg_code: "برنامه‌نویسی", sg_ai: "اتوماسیون و هوش مصنوعی",
      sg_sec: "امنیت و مقاوم‌سازی", sg_pentest: "تست نفوذ", sg_forensics: "فارنزیک و پاسخ به حادثه",
      exp_0_period: "۱۳۹۹ تا امروز", exp_0_company: "فریلنس و استودیو IODECK", exp_0_role: "مهندس DevOps و طراح سیستم",
      exp_0_p1: "طراحی پایپ‌لاین‌های چندمرحله‌ای CI/CD با گیت کیفیت، امکان بازگشت و ثبت تغییرات.",
      exp_0_p2: "ساخت و مقاوم‌سازی پلتفرم‌های کانتینری با سیاست امنیتی، کنترل زمان اجرا و اسکن ایمیج.",
      exp_0_p3: "راه‌اندازی متریک، لاگ و هشدار تا خطاها زودتر دیده و رفع شوند.",
      exp_0_p4: "خودکارسازی زیرساخت با Terraform و Ansible روی سرور فیزیکی، VPS و کلاد.",
      exp_0_p5: "تحویل بیش از ۲۵ سایت برای مشتری‌ها، از مطب و تعمیرگاه تا فروشگاه و شرکت حمل‌ونقل.",
      exp_0_p6: "ساخت ARX AI، اتوماسیون n8n، ربات تلگرام و ایجنت‌هایی که از پایگاه دانش جواب می‌دهند.",
      skill_1: "\u0645\u0647\u0646\u062f\u0633\u06cc \u062f\u0648\u0627\u067e\u0633",
      skill_2: "\u06a9\u0648\u0628\u0631\u0646\u062a\u06cc\u0632 \u0648 \u06a9\u0627\u0646\u062a\u06cc\u0646\u0631",
      skill_3: "\u062e\u0637 \u0644\u0648\u0644\u0647 \u0647\u0627\u06cc CI/CD",
      skill_4: "\u0631\u0627\u06cc\u0627\u0646\u0634 \u0627\u0628\u0631\u06cc (AWS / Azure / GCP)",
      skill_5: "Terraform / IaC",
      skill_6: "\u0645\u0627\u0646\u06cc\u062a\u0648\u0631\u06cc\u0646\u06af \u0648 \u0645\u0634\u0627\u0647\u062f\u0647 \u067e\u0630\u06cc\u0631\u06cc",
      exp_title: "\u0633\u0648\u0627\u0628\u0642 \u0634\u063a\u0644\u06cc",
      exp_desc: "\u0633\u0648\u0627\u0628\u0642 \u062d\u0631\u0641\u0647 \u0627\u06cc \u062f\u0631 \u062d\u0648\u0632\u0647 \u0632\u06cc\u0631\u0633\u0627\u062e\u062a\u060c \u067e\u0634\u062a\u06cc\u0628\u0627\u0646\u06cc \u0648 \u062a\u0648\u0633\u0639\u0647 \u0646\u0631\u0645 \u0627\u0641\u0632\u0627\u0631.",
      exp_1_period: "\u0645\u06cc \u06f2\u06f0\u06f2\u06f3 \u062a\u0627 \u06f2\u06f0\u06f2\u06f4",
      exp_1_company: "\u067e\u0627\u0631\u0633 \u067e\u06a9",
      exp_1_role: "\u067e\u0634\u062a\u06cc\u0628\u0627\u0646 \u0641\u0646\u06cc \u0632\u06cc\u0631\u0633\u0627\u062e\u062a",
      exp_1_text: "\u067e\u0627\u0631\u0633 \u067e\u06a9 (\u0622\u0628\u0631\u0647\u0627)\u060c \u062a\u0647\u0631\u0627\u0646 - \u067e\u0634\u062a\u06cc\u0628\u0627\u0646\u06cc \u0641\u0646\u06cc \u0633\u0631\u0648\u06cc\u0633 \u0647\u0627\u06cc \u0632\u06cc\u0631\u0633\u0627\u062e\u062a\u06cc \u0648 \u0639\u0645\u0644\u06cc\u0627\u062a \u06a9\u0644\u0648\u062f.",
      exp_2_period: "\u0698\u0648\u0626\u0646 \u06f2\u06f0\u06f1\u06f8 \u062a\u0627 \u0645\u0627\u0631\u0633 \u06f2\u06f0\u06f2\u06f3",
      exp_2_company: "\u062a\u062c\u0647\u06cc\u0632 \u0646\u06cc\u0631\u0648 \u0632\u0646\u06af\u0627\u0646 (TNZ Oil)",
      exp_2_role: "\u062a\u0648\u0633\u0639\u0647 \u062f\u0647\u0646\u062f\u0647 \u0641\u0648\u0644 \u0627\u0633\u062a\u06a9",
      exp_2_text: "\u062a\u062c\u0647\u06cc\u0632 \u0646\u06cc\u0631\u0648 \u0632\u0646\u06af\u0627\u0646 (TNZ Oil)\u060c \u062a\u0647\u0631\u0627\u0646 - \u062a\u0648\u0633\u0639\u0647 \u0641\u0648\u0644 \u0627\u0633\u062a\u06a9 \u0648 \u062a\u062d\u0648\u06cc\u0644 \u067e\u0644\u062a\u0641\u0631\u0645.",
      exp_3_period: "\u0641\u0648\u0631\u06cc\u0647 \u06f2\u06f0\u06f1\u06f9 \u062a\u0627 \u0622\u0648\u0631\u06cc\u0644 \u06f2\u06f0\u06f2\u06f0",
      exp_3_company: "Enermonde",
      exp_3_role: "\u067e\u0634\u062a\u06cc\u0628\u0627\u0646\u06cc \u0648 \u0646\u06af\u0647\u062f\u0627\u0631\u06cc \u0633\u0631\u0648\u06cc\u0633",
      exp_3_text: "\u0627\u0646\u0631\u0645\u0648\u0646\u062f\u060c \u062a\u0647\u0631\u0627\u0646 - \u067e\u0634\u062a\u06cc\u0628\u0627\u0646\u06cc\u060c \u0646\u06af\u0647\u062f\u0627\u0631\u06cc \u0648 \u062a\u062f\u0627\u0648\u0645 \u0633\u0631\u0648\u06cc\u0633.",
      exp_4_period: "\u0698\u0648\u0626\u0646 \u06f2\u06f0\u06f1\u06f8 \u062a\u0627 \u0646\u0648\u0627\u0645\u0628\u0631 \u06f2\u06f0\u06f1\u06f9",
      exp_4_company: "\u0633\u0645\u0627 \u0633\u0627\u0645\u0627\u0646\u0647",
      exp_4_role: "\u06a9\u0627\u0631\u0634\u0646\u0627\u0633 \u0641\u0646\u06cc \u0646\u0631\u0645 \u0627\u0641\u0632\u0627\u0631",
      exp_4_text: "\u0633\u0645\u0627 \u0633\u0627\u0645\u0627\u0646\u0647\u060c \u062a\u0647\u0631\u0627\u0646 - \u062a\u0648\u0633\u0639\u0647 \u0646\u0631\u0645 \u0627\u0641\u0632\u0627\u0631 \u0648 \u0639\u0645\u0644\u06cc\u0627\u062a \u0641\u0646\u06cc.",
      edu_title: "\u0633\u0648\u0627\u0628\u0642 \u062a\u062d\u0635\u06cc\u0644\u06cc",
      edu_desc: "\u067e\u06cc\u0634\u06cc\u0646\u0647 \u062a\u062d\u0635\u06cc\u0644\u06cc \u0648 \u0633\u0648\u0627\u0628\u0642 \u0622\u0645\u0648\u0632\u0634 \u0631\u0633\u0645\u06cc.",
      edu_1_period: "\u0627\u0632 \u06f2\u06f0\u06f2\u06f3",
      edu_1_school: "\u062f\u0627\u0646\u0634\u06af\u0627\u0647 \u0641\u0631\u0627\u0646 \u0645\u0647\u0631",
      edu_1_degree: "\u06a9\u0627\u0631\u0634\u0646\u0627\u0633\u06cc \u0627\u0631\u0634\u062f \u0639\u0644\u0648\u0645 \u06a9\u0627\u0645\u067e\u06cc\u0648\u062a\u0631",
      edu_1_text: "\u06af\u0631\u0627\u06cc\u0634: \u0634\u0628\u06a9\u0647 \u0647\u0627\u06cc \u06a9\u0627\u0645\u067e\u06cc\u0648\u062a\u0631\u06cc | \u0645\u0639\u062f\u0644: \u06f1\u06f8",
      edu_2_period: "\u06f2\u06f0\u06f1\u06f7 \u062a\u0627 \u06f2\u06f0\u06f2\u06f3",
      edu_2_school: "\u062f\u0627\u0646\u0634\u06af\u0627\u0647 \u0641\u0631\u0627\u0646 \u0645\u0647\u0631",
      edu_2_degree: "\u06a9\u0627\u0631\u0634\u0646\u0627\u0633\u06cc \u0639\u0644\u0648\u0645 \u06a9\u0627\u0645\u067e\u06cc\u0648\u062a\u0631",
      edu_2_text: "\u06af\u0631\u0627\u06cc\u0634: \u0646\u0631\u0645 \u0627\u0641\u0632\u0627\u0631 | \u0645\u0639\u062f\u0644: \u06f1\u06f5",
      edu_3_period: "\u06f2\u06f0\u06f0\u06f8 \u062a\u0627 \u06f2\u06f0\u06f0\u06f9",
      edu_3_school: "\u0631\u0627\u06cc\u0627\u0646 \u06a9\u0627\u0634\u06cc\u0647\u0627",
      edu_3_degree: "\u062f\u06cc\u067e\u0644\u0645 \u0639\u0644\u0648\u0645 \u062a\u062c\u0631\u0628\u06cc",
      edu_3_text: "\u0645\u0639\u062f\u0644: \u06f1\u06f3",
      wp_title: "\u0646\u0645\u0648\u0646\u0647 \u0633\u0627\u06cc\u062a \u0647\u0627\u06cc \u0648\u0631\u062f\u067e\u0631\u0633\u06cc",
      wp_desc: "\u0633\u0627\u06cc\u062a \u0647\u0627\u06cc\u06cc \u06a9\u0647 \u0628\u0627 \u0648\u0631\u062f\u067e\u0631\u0633 \u0637\u0631\u0627\u062d\u06cc \u0648 \u067e\u06cc\u0627\u062f\u0647 \u0633\u0627\u0632\u06cc \u0634\u062f\u0647 \u0627\u0646\u062f.",
      projects_title: "\u0646\u0645\u0648\u0646\u0647 \u06a9\u0627\u0631\u0647\u0627",
      projects_desc: "\u0646\u0645\u0627\u06cc\u06cc \u0627\u0632 \u0641\u0639\u0627\u0644\u06cc\u062a \u0647\u0627\u06cc \u0632\u06cc\u0631\u0633\u0627\u062e\u062a\u06cc \u0648 \u062a\u062d\u0648\u06cc\u0644 \u0645\u0647\u0646\u062f\u0633\u06cc.",
      project_1_title: "\u067e\u0627\u06cc\u067e\u0644\u0627\u06cc\u0646 \u0645\u0647\u0627\u062c\u0631\u062a \u0628\u0647 \u06a9\u0644\u0648\u062f",
      project_1_desc: "\u0627\u0633\u062a\u0642\u0631\u0627\u0631 \u0686\u0646\u062f\u0645\u0631\u062d\u0644\u0647 \u0627\u06cc \u0628\u0627 \u06af\u06cc\u062a \u0647\u0627\u06cc \u06a9\u0646\u062a\u0631\u0644 \u06a9\u06cc\u0641\u06cc\u062a\u060c \u0627\u0633\u062a\u0631\u0627\u062a\u0698\u06cc \u0628\u0627\u0632\u06af\u0634\u062a \u0648 \u062b\u0628\u062a \u06a9\u0627\u0645\u0644 \u0631\u0648\u06cc\u062f\u0627\u062f\u0647\u0627.",
      project_2_title: "\u0633\u062e\u062a \u0633\u0627\u0632\u06cc \u067e\u0644\u062a\u0641\u0631\u0645 \u06a9\u0627\u0646\u062a\u06cc\u0646\u0631\u06cc",
      project_2_desc: "\u0627\u0639\u0645\u0627\u0644 \u0633\u06cc\u0627\u0633\u062a \u0647\u0627\u06cc \u0627\u0645\u0646\u06cc\u062a\u06cc\u060c \u06a9\u0646\u062a\u0631\u0644 \u0632\u0645\u0627\u0646 \u0627\u062c\u0631\u0627 \u0648 \u06cc\u06a9\u067e\u0627\u0631\u0686\u0647 \u0633\u0627\u0632\u06cc \u0627\u0633\u06a9\u0646 \u0627\u06cc\u0645\u06cc\u062c.",
      project_3_title: "\u067e\u0634\u062a\u0647 \u0645\u0627\u0646\u06cc\u062a\u0648\u0631\u06cc\u0646\u06af",
      project_3_desc: "\u0645\u062a\u0631\u06cc\u06a9\u060c \u0644\u0627\u06af\u060c \u0647\u0634\u062f\u0627\u0631 \u0648 \u062f\u0627\u0634\u0628\u0648\u0631\u062f \u0628\u0631\u0627\u06cc \u06a9\u0627\u0647\u0634 \u0632\u0645\u0627\u0646 \u0631\u0641\u0639 \u062e\u0637\u0627 \u0648 \u0627\u0641\u0632\u0627\u06cc\u0634 \u067e\u0627\u06cc\u062f\u0627\u0631\u06cc.",
      certs_title: "\u06af\u0648\u0627\u0647\u06cc\u0646\u0627\u0645\u0647 \u0647\u0627",
      certs_desc: "\u0622\u062e\u0631\u06cc\u0646 \u062f\u0648\u0631\u0647 \u0647\u0627 \u0648 \u06af\u0648\u0627\u0647\u06cc\u0646\u0627\u0645\u0647 \u0647\u0627\u06cc \u062d\u0631\u0641\u0647 \u0627\u06cc.",
      certs_prev: "\u06af\u0648\u0627\u0647\u06cc\u0646\u0627\u0645\u0647 \u0642\u0628\u0644\u06cc",
      certs_next: "\u06af\u0648\u0627\u0647\u06cc\u0646\u0627\u0645\u0647 \u0628\u0639\u062f\u06cc",
      certs_close: "\u0628\u0633\u062a\u0646 \u0646\u0645\u0627\u06cc\u0646\u062f\u0647",
      contact_title: "\u062a\u0645\u0627\u0633",
      contact_desc: "\u0628\u0631\u0627\u06cc \u0647\u0645\u06a9\u0627\u0631\u06cc\u060c \u0645\u0634\u0627\u0648\u0631\u0647 \u06cc\u0627 \u0641\u0631\u0635\u062a \u0647\u0627\u06cc \u0634\u063a\u0644\u06cc \u067e\u06cc\u0627\u0645 \u0628\u0641\u0631\u0633\u062a\u06cc\u062f.",
      form_name: "\u0646\u0627\u0645",
      form_email: "\u0627\u06cc\u0645\u06cc\u0644",
      form_subject: "\u0645\u0648\u0636\u0648\u0639",
      form_message: "\u067e\u06cc\u0627\u0645",
      form_send: "\u0627\u0631\u0633\u0627\u0644 \u067e\u06cc\u0627\u0645",
      ph_name: "\u0646\u0627\u0645 \u0634\u0645\u0627",
      ph_email: "\u0627\u06cc\u0645\u06cc\u0644 \u0634\u0645\u0627",
      ph_subject: "\u0645\u0648\u0636\u0648\u0639",
      ph_message: "\u067e\u06cc\u0627\u0645 \u062e\u0648\u062f \u0631\u0627 \u0628\u0646\u0648\u06cc\u0633\u06cc\u062f",
      reach_title: "\u0631\u0627\u0647 \u0647\u0627\u06cc \u0627\u0631\u062a\u0628\u0627\u0637\u06cc",

      support_title: "\u062d\u0645\u0627\u06cc\u062a",
      support_wallet: "\u0627\u0631\u0633\u0627\u0644 USDT TRC20",
      nav_report: "GR",
      report_title: "\u06af\u0632\u0627\u0631\u0634 \u06af\u06cc\u062a\u0647\u0627\u0628",
      report_desc: "\u0646\u0645\u0627\u06cc \u062c\u0627\u0645\u0639 \u0627\u0632 \u0641\u0639\u0627\u0644\u06cc\u062a\u200c\u0647\u0627\u06cc \u0645\u062a\u0646\u200c\u0628\u0627\u0632 \u0648 \u0645\u0639\u06cc\u0627\u0631\u0647\u0627\u06cc \u0645\u0634\u0627\u0631\u06a9\u062a.",
      report_overview: "\u0646\u0645\u0627\u06cc \u06a9\u0644\u06cc \u062d\u0633\u0627\u0628",
      report_contributions: "\u0641\u0639\u0627\u0644\u06cc\u062a \u0645\u0634\u0627\u0631\u06a9\u062a\u06cc (\u06f3\u06f0 \u0631\u0648\u0632 \u0627\u062e\u06cc\u0631)",
      report_languages: "\u062a\u0641\u06a9\u06cc\u06a9 \u0632\u0628\u0627\u0646\u200c\u0647\u0627",
      report_activity: "\u0641\u0639\u0627\u0644\u06cc\u062a\u200c\u0647\u0627\u06cc \u0627\u062e\u06cc\u0631",
      report_focused: "\u062d\u0648\u0632\u0647\u200c\u0647\u0627\u06cc \u062a\u0645\u0631\u06a9\u0632",
      report_totalStars: "\u0645\u062c\u0645\u0648\u0639 \u0633\u062a\u0627\u0631\u0647\u200c\u0647\u0627",
      report_totalForks: "\u0645\u062c\u0645\u0648\u0639 \u0641\u0648\u0631\u06a9\u200c\u0647\u0627",
      report_totalRepos: "\u0631\u06cc\u067e\u0648\u0647\u0627\u06cc \u0639\u0645\u0648\u0645\u06cc",
      report_followers: "\u062f\u0646\u0628\u0627\u0644\u200c\u06a9\u0646\u0646\u062f\u06af\u0627\u0646",
      report_following: "\u062f\u0646\u0628\u0627\u0644\u200c\u0634\u0648\u0646\u062f\u0647",
      report_pullRequests: "\u062f\u0631\u062e\u0648\u0627\u0633\u062a\u200c\u0647\u0627\u06cc Pull",
      report_issues: "\u0645\u0633\u0627\u0626\u0644",
      report_lastYear: "\u0645\u0634\u0627\u0631\u06a9\u062a \u0633\u0627\u0644",
      report_noActivity: "\u0647\u06cc\u0686 \u0641\u0639\u0627\u0644\u06cc\u062a\u06cc \u062f\u0631 \u06f3\u06f0 \u0631\u0648\u0632 \u0627\u062e\u06cc\u0631 \u062b\u0628\u062a \u0646\u0634\u062f\u0647.",
      portfolio_title: "\u0646\u0645\u0648\u0646\u0647 \u06a9\u0627\u0631\u0647\u0627",
      portfolio_desc: "\u067e\u0644\u062a\u0641\u0631\u0645\u200c\u0647\u0627\u060c \u0633\u0627\u06cc\u062a\u200c\u0647\u0627 \u0648 \u0627\u067e\u0644\u06cc\u06a9\u06cc\u0634\u0646\u200c\u0647\u0627\u06cc\u06cc \u06a9\u0647 \u0637\u0631\u0627\u062d\u06cc \u0648 \u067e\u06cc\u0627\u062f\u0647 \u0633\u0627\u0632\u06cc \u0634\u062f\u0647.",
      portfolio_coming: "\u0628\u0647\u200c\u0632\u0648\u062f\u06cc",
      portfolio_offline: "\u0645\u0648\u0642\u062a\u0627 \u063a\u06cc\u0631\u0641\u0639\u0627\u0644",
      portfolio_loading: "\u062f\u0631 \u062d\u0627\u0644 \u0628\u0627\u0631\u06af\u0630\u0627\u0631\u06cc \u0633\u0627\u06cc\u062a...",
      portfolio_blocked: "\u0633\u0627\u06cc\u062a \u0646\u0645\u062a\u0648\u0627\u0646\u0633\u062a \u062f\u0631 iframe \u0628\u0627\u0631 \u0634\u0648\u062f\u060c \u062f\u0631 \u062d\u0627\u0644 \u0628\u0627\u0632 \u06a9\u0631\u062f\u0646 \u062f\u0631 \u062a\u0627\u0628 \u062c\u062f\u06cc\u062f..."
    }
  };

  dict.en.site_title = "maddix | DevOps Engineer";
  dict.en.meta_description = "maddix | DevOps Engineer, Cloud & Platform Specialist";
  dict.fa.site_title = "\u0645\u062d\u0645\u062f \u0645\u0647\u0631\u0627\u0646\u06cc | \u0645\u0647\u0646\u062f\u0633 \u062f\u0648\u0627\u067e\u0633";
  dict.fa.meta_description =
    "\u0645\u062d\u0645\u062f \u0645\u0647\u0631\u0627\u0646\u06cc | \u0645\u0647\u0646\u062f\u0633 \u062f\u0648\u0627\u067e\u0633\u060c \u067e\u0644\u062a\u0641\u0631\u0645 \u0648 \u0632\u06cc\u0631\u0633\u0627\u062e\u062a \u0627\u0628\u0631\u06cc";
  /* project copy */
  Object.assign(dict.en, {
    "arx_eye": "God's Eye: live flights, earthquakes and natural events",
    "arx_desc": "An AI workspace you run with your hands. The camera reads gestures and gaze, and one screen holds a live globe, a drawing board, engineering tools and an agent.",
    "arx_note": "Runs on your own computer. Hand and face tracking stay in the browser.",
    "arx_ai_desc": "ARX AI is the desktop app for coding agents that carries these screens.",
    "arx_xray": "3D anatomy",
    "arx_eng": "Engineering blueprints",
    "arx_science": "Science lab",
    "arx_craft": "3D models from drawings",
    "pf_shiktak": "Clothing store built around original artwork.",
    "pf_valahamrah": "Marketplace for buying and selling premium SIM numbers.",
    "pf_baharsystem": "Car monitor and stereo repair centre in Tehran.",
    "pf_bahartamir": "Magazine on car electronics repair, parts and technology.",
    "pf_baharaudio": "Car audio and video.",
    "pf_zabtava": "Repair and installation of car audio and video systems.",
    "pf_nebula": "Knowledge and language models: answers that come from a maintained vault. Links are on the way.",
    "pf_iodeckevolution": "Persian-first AI chat with web tools and REST and MCP access.",
    "pf_knowledge": "A knowledge vault you can explore as a map.",
    "pf_iodeck": "Web design, platform development and Android apps.",
    "pf_tradelab": "Charts, indicators and a research desk for traders.",
    "pf_samanjb": "Portfolio of a painter, illustrator and designer.",
    "pf_drkimiah": "Clinic site for physical medicine and rehabilitation.",
    "pf_drmehrani": "Site of a general practitioner in Tehran.",
    "pf_drsam": "German site for an aesthetic practice.",
    "pf_soea": "Enterprise security architecture laboratory and maturity assessment.",
    "pf_faran": "University portal, from the front page to the student desk.",
    "pf_soleimani": "Computer system performance evaluation and capacity planning.",
    "pf_tahabarber": "Men's barbershop with phone booking.",
    "pf_malavan": "News and results for the Malavan football club.",
    "pf_tehransuzuki": "Suzuki Vitara and Grand Vitara service centre.",
    "pf_surinsf": "Industrial electrical, automation and instrumentation supplier.",
    "pf_alefparvaz": "Visa and travel document guide for Iranians.",
    "pf_kurtviana": "Transport and logistics company in Brazil.",
    "pf_panahyar": "A platform for managing an immigration journey.",
    "pf_balerion": "Template for a software product studio.",
    "pf_dreamfyre": "Portfolio template.",
    "pf_maddixtools": "A small toolbox for IP and domain checks.",
    "gate_work": "I design, build and run complete systems: the site people use, the automation behind it and the servers under it.",
    "gate_work_btn": "See the projects",
    "gate_arx": "An AI workspace you run with your hands, with a live view of the whole world.",
    "gate_arx_btn": "Meet ARX",
    "gate_or": "or"
});
  Object.assign(dict.fa, {
    "arx_eye": "چشم جهان: پرواز، زلزله و رویدادهای طبیعی زنده",
    "arx_desc": "محیط کار هوشمندی که با دست کنترل می‌شود. دوربین اشاره و نگاه را می‌خواند و کرهٔ زندهٔ زمین، تختهٔ طراحی، ابزار مهندسی و ایجنت در یک صفحه کنار هم هستند.",
    "arx_note": "روی کامپیوتر خودتان اجرا می‌شود و تشخیص دست و چهره در همان مرورگر می‌ماند.",
    "arx_ai_desc": "‏ARX AI برنامه‌ی دسکتاپ برای ایجنت‌های برنامه‌نویسی است و همین صفحه‌ها را در خودش دارد.",
    "arx_xray": "آناتومی سه‌بعدی",
    "arx_eng": "نقشهٔ مهندسی",
    "arx_science": "آزمایشگاه علوم",
    "arx_craft": "ساخت مدل سه‌بعدی از نقشه",
    "pf_shiktak": "فروشگاه پوشاک با طرح‌های هنری اورجینال.",
    "pf_valahamrah": "بازار خرید و فروش سیم‌کارت‌های رند.",
    "pf_baharsystem": "مرکز تعمیر مانیتور و ضبط خودرو در تهران.",
    "pf_bahartamir": "مجلهٔ تخصصی تعمیرات، قطعات و تکنولوژی خودرو.",
    "pf_baharaudio": "صوت و تصویر خودرو.",
    "pf_zabtava": "تعمیر و نصب تخصصی سیستم صوتی و تصویری خودرو.",
    "pf_nebula": "دانش و مدل‌های زبانی: پاسخ از دل یک پایگاه دانش زنده. لینک‌ها به‌زودی.",
    "pf_iodeckevolution": "گفتگوی هوشمند فارسی با ابزار وب و دسترسی REST و MCP.",
    "pf_knowledge": "پایگاه دانشی که مثل نقشه در آن می‌گردید.",
    "pf_iodeck": "طراحی وب، توسعهٔ پلتفرم و اپ اندروید.",
    "pf_tradelab": "نمودار، اندیکاتور و میز پژوهش برای معامله‌گران.",
    "pf_samanjb": "نمونه‌کار یک نقاش، تصویرساز و طراح.",
    "pf_drkimiah": "سایت مطب طب فیزیکی و توانبخشی.",
    "pf_drmehrani": "سایت پزشک عمومی در تهران.",
    "pf_drsam": "سایت آلمانی یک مطب زیبایی.",
    "pf_soea": "آزمایشگاه معماری امنیت سازمانی و ارزیابی بلوغ.",
    "pf_faran": "درگاه دانشگاه، از صفحهٔ اصلی تا میز کار آموزش.",
    "pf_soleimani": "ارزیابی کارایی سیستم‌ها و تصمیم ظرفیت.",
    "pf_tahabarber": "پیرایش مردانه با رزرو تلفنی.",
    "pf_malavan": "خبر و نتایج باشگاه ملوان بندرانزلی.",
    "pf_tehransuzuki": "تعمیرگاه تخصصی سوزوکی ویتارا و گرند ویتارا.",
    "pf_surinsf": "تأمین تجهیزات برق صنعتی، اتوماسیون و ابزار دقیق.",
    "pf_alefparvaz": "راهنمای ویزا و مدارک سفر برای ایرانیان.",
    "pf_kurtviana": "شرکت حمل‌ونقل و لجستیک در برزیل.",
    "pf_panahyar": "پلتفرم مدیریت مسیر مهاجرت.",
    "pf_balerion": "قالب استودیوی توسعهٔ محصول نرم‌افزاری.",
    "pf_dreamfyre": "قالب نمونه‌کار.",
    "pf_maddixtools": "جعبه‌ابزار بررسی IP و دامنه.",
    "gate_work": "سیستم کامل طراحی می‌کنم، می‌سازم و نگه می‌دارم: سایت، اتوماسیون پشت آن و سروری که رویش اجرا می‌شود.",
    "gate_work_btn": "دیدن پروژه‌ها",
    "gate_arx": "محیط کار هوشمندی که با دست کنترل می‌شود، با نمایی زنده از تمام جهان.",
    "gate_arx_btn": "آشنایی با ARX",
    "gate_or": "یا"
});
  /* end project copy */
  dict.en.theme_light = "Light";
  dict.en.theme_dark = "maddix";
  dict.en.theme_arx = "ARX";
  dict.en.theme_godseye = "Godseye";
  dict.en.theme_eye = "Eye";
  dict.en.theme_galaxy = "Galaxy";
  dict.en.aria_switch_lang = "Switch language";
  dict.en.aria_toggle_theme = "Toggle theme";
  dict.fa.theme_light = "\u0631\u0648\u0634\u0646";
  dict.fa.theme_dark = "مدیکس";
  dict.fa.theme_arx = "ARX";
  dict.fa.theme_godseye = "گادزآی";
  dict.fa.theme_eye = "چشم";
  dict.fa.theme_galaxy = "کهکشان";
  dict.fa.aria_switch_lang = "\u062a\u063a\u06cc\u06cc\u0631 \u0632\u0628\u0627\u0646";
  dict.fa.aria_toggle_theme = "\u062a\u063a\u06cc\u06cc\u0631 \u062a\u0645";

  const clockTime = document.getElementById("clockTime");
  const clockDate = document.getElementById("clockDate");

  const nav = document.getElementById("mainNav");
  const year = document.getElementById("year");
  const metaDescription = document.getElementById("metaDescription");
  const langToggle = document.getElementById("langToggle");
  const langToggleText = document.getElementById("langToggleText");
  const themeToggle = document.getElementById("themeToggle");
  const themeToggleText = document.getElementById("themeToggleText");
  const themeIcon = document.getElementById("themeIcon");
  const i18nNodes = Array.from(document.querySelectorAll("[data-i18n]"));
  const i18nPlaceholderNodes = Array.from(document.querySelectorAll("[data-i18n-placeholder]"));
  const meters = Array.from(document.querySelectorAll(".meter span"));
  const LANG_KEY = "site_lang";
  const THEME_KEY = "site_theme";
  // Each theme has its own full-screen scene: globe, eye, ringed planet, block cube.
  const THEMES = ["dark", "arx", "eye", "godseye", "galaxy", "light"];
  const THEME_ICONS = { dark: "bi bi-globe2", arx: "bi bi-box", eye: "bi bi-eye", godseye: "bi bi-asterisk", galaxy: "bi bi-stars", light: "bi bi-sun" };
  let currentLang = "en";
  let currentTheme = "dark";

  const getStored = (key) => {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  };

  const setStored = (key, value) => {
    try {
      localStorage.setItem(key, value);
    } catch {
      // ignore storage failures (private mode / restrictive browsers)
    }
  };

  if (year) year.textContent = new Date().getFullYear();

  const toggleNav = () => {
    if (!nav) return;
    nav.classList.toggle("scrolled", window.scrollY > 18);
  };
  toggleNav();
  let navTicking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (navTicking) return;
      navTicking = true;
      window.requestAnimationFrame(() => {
        toggleNav();
        navTicking = false;
      });
    },
    { passive: true }
  );

  function updateControlLabels() {
    const tr = dict[currentLang] || dict.en;
    if (langToggleText) {
      langToggleText.textContent = currentLang === "fa" ? "EN" : "FA";
    }
    if (themeToggleText) {
      themeToggleText.textContent = tr["theme_" + currentTheme] || currentTheme;
    }
    if (themeIcon) {
      themeIcon.className = THEME_ICONS[currentTheme] || "bi bi-palette";
    }
    if (langToggle && tr.aria_switch_lang) {
      langToggle.setAttribute("aria-label", tr.aria_switch_lang);
    }
    if (themeToggle && tr.aria_toggle_theme) {
      themeToggle.setAttribute("aria-label", tr.aria_toggle_theme);
    }
  }

  function applyTheme(theme) {
    currentTheme = THEMES.includes(theme) ? theme : "dark";
    // eye shares the black styles; galaxy uses the base (blue) styles.
    document.documentElement.setAttribute("data-theme", ["eye", "arx", "godseye"].includes(currentTheme) ? "dark" : currentTheme);
    document.documentElement.setAttribute("data-variant", currentTheme);
    if (getStored(THEME_KEY) !== currentTheme) {
      setStored(THEME_KEY, currentTheme);
    }
    updateControlLabels();
    window.dispatchEvent(new Event("themechange"));
  }

  function applyLanguage(lang, animate = true) {
    const safeLang = lang === "fa" ? "fa" : "en";
    const tr = dict[safeLang];
    currentLang = safeLang;

    if (animate) {
      document.body.classList.add("lang-transition");
      window.setTimeout(() => document.body.classList.remove("lang-transition"), 220);
    }

    document.documentElement.lang = safeLang;
    document.documentElement.dir = safeLang === "fa" ? "rtl" : "ltr";

    window.dispatchEvent(new Event("languagechange"));

    i18nNodes.forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (tr[key]) el.textContent = tr[key];
    });

    i18nPlaceholderNodes.forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (tr[key]) el.setAttribute("placeholder", tr[key]);
    });
    if (tr.site_title) document.title = tr.site_title;
    if (metaDescription && tr.meta_description) {
      metaDescription.setAttribute("content", tr.meta_description);
    }

    if (getStored(LANG_KEY) !== safeLang) {
      setStored(LANG_KEY, safeLang);
    }
    updateControlLabels();
  }

  langToggle?.addEventListener("click", () => {
    applyLanguage(currentLang === "en" ? "fa" : "en");
  });
  themeToggle?.addEventListener("click", () => {
    applyTheme(THEMES[(THEMES.indexOf(currentTheme) + 1) % THEMES.length]);
  });

  const preferredTheme = getStored(THEME_KEY) || "dark";
  applyTheme(preferredTheme);

  const preferredLang = getStored(LANG_KEY) || "en";
  applyLanguage(preferredLang, false);

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saveDataMode = !!(navigator.connection && navigator.connection.saveData);
  const lowPowerDevice =
    window.innerWidth < 992 ||
    (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) ||
    ("ontouchstart" in window && (navigator.maxTouchPoints || 0) > 0);

  function makeOrbitRing(radius, color, speed, offset, tilt) {
    const rGroup = new THREE.Group();
    rGroup.rotation.x = tilt;
    const segs = 48;
    const pts = [];
    for (let i = 0; i <= segs; i++) {
      const theta = (i / segs) * Math.PI * 2;
      pts.push(new THREE.Vector3(
        Math.cos(theta) * radius,
        Math.sin(theta * 0.7 + offset) * 0.4,
        Math.sin(theta) * radius
      ));
    }
    const ringGeo = new THREE.BufferGeometry().setFromPoints(pts);
    const ringMat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.2 });
    rGroup.add(new THREE.Line(ringGeo, ringMat));
    const dot = new THREE.Mesh(
      new THREE.SphereGeometry(0.06, 8, 8),
      new THREE.MeshBasicMaterial({ color })
    );
    dot.position.set(radius, 0, 0);
    rGroup.add(dot);
    return { group: rGroup, dot, radius, speed, offset, tilt, angle: offset };
  }

  function initThreeBackground() {
    if (saveDataMode || !window.THREE || !window.MaddixScenes) return;
    window.MaddixScenes.init(document.getElementById("hero3d"), {
      theme: currentTheme,
      low: lowPowerDevice,
      still: reduceMotion
    });
  }

  function initMiniThree(id, opts) {
    if (!window.THREE || reduceMotion || saveDataMode || lowPowerDevice) return;
    const container = document.getElementById(id);
    if (!container) return;
    const s = opts.size || 30;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 50);
    camera.position.set(0, 0, s * 0.3);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);
    const ambient = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambient);
    const group = new THREE.Group();
    scene.add(group);
    const geo = new THREE.SphereGeometry(s * 0.08, 12, 12);
    const mat = new THREE.MeshStandardMaterial({
      color: opts.color || 0x1fe0b5, wireframe: true, transparent: true, opacity: 0.25
    });
    const mesh = new THREE.Mesh(geo, mat);
    group.add(mesh);
    if (opts.ring) {
      const ring = makeOrbitRing(s * 0.14, opts.ringColor || 0x7c3aed, 0.5, 0, 0.2);
      group.add(ring.group);
      const ring2 = makeOrbitRing(s * 0.12, opts.ringColor2 || 0x1ba5ff, 0.7, Math.PI / 2, -0.3);
      group.add(ring2.group);
    }
    const particles = [];
    for (let i = 0; i < (opts.particles || 20); i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = s * 0.18 + Math.random() * s * 0.1;
      const pos = new THREE.Vector3(
        Math.sin(phi) * Math.cos(theta) * r,
        Math.sin(phi) * Math.sin(theta) * r * 0.5,
        Math.cos(phi) * r
      );
      const pMat = new THREE.MeshBasicMaterial({ color: opts.color || 0xa8bbd9, transparent: true, opacity: 0.2 });
      const pMesh = new THREE.Mesh(new THREE.SphereGeometry(0.03, 4, 4), pMat);
      pMesh.position.copy(pos);
      group.add(pMesh);
      particles.push({ mesh: pMesh, speed: 0.1 + Math.random() * 0.2, phase: Math.random() * Math.PI * 2 });
    }
    function resize() {
      const w = container.clientWidth, h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
    let clock = new THREE.Clock();
    let visible = false;
    new IntersectionObserver(([entry]) => {
      const was = visible;
      visible = entry.isIntersecting;
      if (visible && !was) { clock.getDelta(); animate(); }
    }).observe(container);
    function animate() {
      if (!visible) return;
      requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const t = clock.getElapsedTime();
      group.rotation.y += delta * (opts.speed || 0.4);
      group.rotation.x = Math.sin(t * 0.15) * 0.1;
      mesh.rotation.x += delta * 0.2;
      mesh.rotation.z += delta * 0.1;
      particles.forEach(p => {
        p.mesh.position.y += Math.sin(t * p.speed + p.phase) * 0.001;
      });
      renderer.render(scene, camera);
    }
  }

  function initClock() {
    if (!clockTime || !clockDate) return;
    const tehanOffset = 3.5 * 60 * 60 * 1000;
    function tick() {
      const now = new Date();
      const tehran = new Date(now.getTime() + tehanOffset + now.getTimezoneOffset() * 60 * 1000);
      const h = String(tehran.getUTCHours()).padStart(2, "0");
      const m = String(tehran.getUTCMinutes()).padStart(2, "0");
      const s = String(tehran.getUTCSeconds()).padStart(2, "0");
      clockTime.textContent = h + ":" + m + ":" + s;
      if (currentLang === "fa") {
        const persianMonths = ["ژانویه", "فوریه", "مارس", "آوریل", "مه", "ژوئن", "ژوئیه", "اوت", "سپتامبر", "اکتبر", "نوامبر", "دسامبر"];
        clockDate.textContent = tehran.getUTCDate() + " " + persianMonths[tehran.getUTCMonth()] + " " + tehran.getUTCFullYear();
      } else {
        clockDate.textContent = tehran.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
      }
    }
    tick();
    setInterval(tick, 1000);
  }

  function initGitHubReport() {
    const container = document.getElementById("reportContent");
    if (!container) return;
    Promise.all([
      fetch("data/stats.json").then(r => r.json()).catch(() => null),
      fetch("data/activity.json").then(r => r.json()).catch(() => null)
    ]).then(([stats, activity]) => {
      if (!stats || !stats.user) return;
      const u = stats.user;
      const setText = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val != null ? val : "-";
      };
      setText("statStars", u.total_stars);
      setText("statForks", u.total_forks);
      setText("statRepos", u.public_repos);
      setText("statFollowers", u.followers);
      setText("statFollowing", u.following);
      setText("statPRs", u.pull_requests);
      setText("statIssues", stats.open_issues);
      setText("statContribs", u.last_year_contributions);
      const barContainer = document.getElementById("contribBars");
      if (barContainer && Array.isArray(stats.contribution_days)) {
        barContainer.innerHTML = "";
        stats.contribution_days.forEach((count) => {
          const bar = document.createElement("div");
          bar.className = "contribution-bar";
          const h = Math.max(2, Math.min(44, count * 3.5));
          bar.style.height = h + "px";
          if (count === 0) bar.style.background = "var(--stroke)";
          else if (count <= 3) bar.style.background = "#0e4429";
          else if (count <= 6) bar.style.background = "#006d32";
          else if (count <= 10) bar.style.background = "#26a641";
          else bar.style.background = "#39d353";
          bar.title = count + " contributions";
          barContainer.appendChild(bar);
        });
      }
      const langContainer = document.getElementById("langBreakdown");
      if (langContainer && Array.isArray(stats.languages)) {
        langContainer.innerHTML = "";
        stats.languages.forEach(([name, pct]) => {
          const row = document.createElement("div");
          row.innerHTML = '<div class="skill-head"><span>' + name + '</span><strong>' + pct + '%</strong></div><div class="meter"><span style="width:' + pct + '%;background:linear-gradient(90deg,var(--accent-2),var(--accent))"></span></div>';
          langContainer.appendChild(row);
        });
      }
      if (Array.isArray(activity) && activity.length > 0) {
        const feed = document.getElementById("activityFeed");
        if (feed) {
          feed.innerHTML = "";
          activity.slice(0, 10).forEach(a => {
            const item = document.createElement("div");
            item.className = "activity-item";
            const date = new Date(a.date);
            const dateStr = date.toLocaleDateString(currentLang === "fa" ? "fa-IR" : "en-US");
            item.innerHTML = '<span>' + a.icon + '</span><span class="muted">' + a.message + '</span><span class="activity-date">' + dateStr + '</span>';
            feed.appendChild(item);
          });
        }
      }
      const focusContainer = document.getElementById("focusTags");
      if (focusContainer && Array.isArray(stats.languages)) {
        focusContainer.innerHTML = "";
        stats.languages.forEach(([name]) => {
          const tag = document.createElement("span");
          tag.className = "focus-tag";
          tag.textContent = name;
          focusContainer.appendChild(tag);
        });
      }
    });
  }

  function initHeroParallax() {
    if (reduceMotion || saveDataMode || lowPowerDevice) return;
    const hero = document.querySelector("#home .hero .container");
    if (!hero) return;
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          const y = Math.min(window.scrollY, 800);
          const progress = Math.min(y / 800, 1);
          const moveY = progress * -30;
          const rotateXVal = progress * 4;
          hero.style.transform = "perspective(800px) translateY(" + moveY.toFixed(1) + "px) rotateX(" + rotateXVal.toFixed(1) + "deg)";
          ticking = false;
        });
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function initParallax() {
    if (reduceMotion || saveDataMode || lowPowerDevice) return;

    const layers = [
      { el: document.querySelector(".orb-1"), ySpeed: -0.08, xSpeed: 0.02 },
      { el: document.querySelector(".orb-2"), ySpeed: 0.06, xSpeed: -0.02 },
      { el: document.querySelector(".bg-grid"), ySpeed: -0.025, xSpeed: 0 }
    ].filter((layer) => layer.el);
    if (!layers.length) return;

    let latestY = window.scrollY || 0;
    let ticking = false;

    const render = () => {
      ticking = false;
      const y = Math.min(latestY, 2400);
      layers.forEach((layer) => {
        const tx = y * layer.xSpeed;
        const ty = y * layer.ySpeed;
        layer.el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
      });
    };

    const onScroll = () => {
      latestY = window.scrollY || 0;
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(render);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    render();
  }

  function initReveal() {
    const revealEls = Array.from(document.querySelectorAll(".reveal"));
    if (!revealEls.length) return;

    const heroReveal = revealEls.filter((el) => el.closest("#home"));
    const scrollReveal = revealEls.filter((el) => !el.closest("#home"));
    heroReveal.forEach((el) => el.classList.add("in"));

    if (!scrollReveal.length) return;
    if (!("IntersectionObserver" in window) || reduceMotion) {
      scrollReveal.forEach((el) => el.classList.add("in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
          } else {
            entry.target.classList.remove("in");
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 }
    );

    scrollReveal.forEach((el) => io.observe(el));
  }

  function initMeters() {
    const fill = (meter) => {
      const level = Number(meter.dataset.level || 0);
      meter.style.width = `${Math.max(0, Math.min(100, level))}%`;
    };

    if (!meters.length) return;
    if (!("IntersectionObserver" in window) || reduceMotion) {
      meters.forEach(fill);
      return;
    }

    const io = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          fill(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -4% 0px", threshold: 0.15 }
    );

    meters.forEach((meter) => io.observe(meter));
  }

  function initPortfolioModal() {
    const cards = Array.from(document.querySelectorAll(".portfolio-card"));
    const clickable = cards.concat(Array.from(document.querySelectorAll(".arx-shot"))).filter((c) => c.dataset.url || c.dataset.img);
    const modal = document.getElementById("portfolioModal");
    const previewImg = document.getElementById("portfolioPreviewImg");
    const loading = document.getElementById("portfolioLoading");
    const urlText = document.getElementById("pmbUrlText");
    const closeBtn = modal?.querySelector(".pmb-close");
    const backdrop = modal?.querySelector(".portfolio-modal-backdrop");
    const externalBtn = document.getElementById("pmbExternal");
    const prevBtn = document.getElementById("pmbPrev");
    const nextBtn = document.getElementById("pmbNext");

    if (!modal || !previewImg) return;

    let currentIndex = 0;

    const loadImage = (card) => {
      const url = card.dataset.url;
      const local = card.dataset.img;
      urlText.textContent = url || card.dataset.label || "";
      previewImg.alt = urlText.textContent;
      if (externalBtn) {
        externalBtn.style.visibility = url ? "" : "hidden";
        if (url) externalBtn.href = url;
      }
      if (loading) loading.classList.remove("hidden");
      if (local) {
        previewImg.src = local;
      } else {
        previewImg.src = url.includes("iodeck.ir")
          ? "https://api.microlink.io/?url=" + encodeURIComponent(url) + "&screenshot=true&overlay=none&meta=false&force=true&embed=screenshot.url"
          : "https://image.thum.io/get/width/1920/crop/1080/" + url;
      }
      previewImg.onload = () => { if (loading) loading.classList.add("hidden"); };
      previewImg.onerror = () => { if (loading) loading.classList.add("hidden"); };
    };

    const openModal = (index) => {
      currentIndex = index;
      modal.classList.add("active");
      document.body.style.overflow = "hidden";
      loadImage(clickable[currentIndex]);
      if (prevBtn) prevBtn.style.display = clickable.length > 1 ? "flex" : "none";
      if (nextBtn) nextBtn.style.display = clickable.length > 1 ? "flex" : "none";
    };

    const closeModal = () => {
      modal.classList.remove("active");
      document.body.style.overflow = "";
      setTimeout(() => { previewImg.src = ""; }, 300);
    };

    const step = (dir) => {
      if (!clickable.length) return;
      currentIndex = (currentIndex + dir + clickable.length) % clickable.length;
      loadImage(clickable[currentIndex]);
    };

    clickable.forEach((card, index) => {
      card.addEventListener("click", (e) => { if (!e.target.closest("a")) openModal(index); });
    });

    prevBtn?.addEventListener("click", (e) => { e.stopPropagation(); step(-1); });
    nextBtn?.addEventListener("click", (e) => { e.stopPropagation(); step(1); });
    closeBtn?.addEventListener("click", closeModal);
    backdrop?.addEventListener("click", closeModal);
    document.addEventListener("keydown", (e) => {
      if (!modal.classList.contains("active")) return;
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });
  }

  initParallax();
  initHeroParallax();
  initReveal();
  initMeters();
  initClock();
  try { initThreeBackground(); } catch (e) { console.warn("3D bg error:", e); }
  window.addEventListener("themechange", () => {
    if (window.MaddixScenes) window.MaddixScenes.setTheme(currentTheme);
    warp(currentTheme === "godseye");
  });
  warp(currentTheme === "godseye");
  try { initMiniThree("mini3dSkills", { shape: "ico", color: 0x7c3aed, ring: true, ringColor: 0x1fe0b5, ringColor2: 0x1ba5ff, particles: 25, speed: 0.3 }); } catch (e) {}
  try { initMiniThree("mini3dReport", { shape: "dode", color: 0x1ba5ff, ring: false, particles: 15, speed: 0.5 }); } catch (e) {}
  initGitHubReport();
  initPortfolioModal();

  // Contact form → Gmail compose
  const contactForm = document.querySelector(".contact-panel form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(contactForm);
      const subj = encodeURIComponent(fd.get("subject") || "Hello");
      const body = encodeURIComponent(
        "Name: " + (fd.get("name") || "") + "\n" +
        "Email: " + (fd.get("_replyto") || "") + "\n\n" +
        (fd.get("message_body") || "")
      );
      window.open("https://mail.google.com/mail/?view=cm&fs=1&to=mohammad@iodeck.ir&su=" + subj + "&body=" + body, "_blank");
    });
  }

  /* ——— Certificate lightbox ——— */
  (function initCertbox() {
    const grid = document.getElementById("certGrid");
    const box = document.getElementById("certbox");
    if (!grid || !box) return;

    const view = document.getElementById("certboxView");
    const titleEl = document.getElementById("certboxTitle");
    const countEl = document.getElementById("certboxCount");
    const items = Array.from(grid.querySelectorAll("picture[data-cert]"));
    let idx = 0;
    let lastFocus = null;

    const tr = () => (dict[currentLang] || dict.en);

    function show(i) {
      idx = (i + items.length) % items.length;
      const img = items[idx].querySelector("img");
      const bigSrc = (img.currentSrc || img.src).replace(/\.webp(\?|$)/, ".jpg$1");
      const probe = new Image();
      probe.onload = () => {
        view.style.setProperty("--ar", (probe.naturalWidth / probe.naturalHeight).toFixed(4));
      };
      probe.src = bigSrc;
      view.style.backgroundImage = 'url("' + bigSrc + '")';
      titleEl.textContent = img.alt || tr().certs_title;
      countEl.textContent = (idx + 1) + " / " + items.length;
      // re-trigger pop animation
      view.style.animation = "none";
      void view.offsetWidth;
      view.style.animation = "";
    }

    function open(i) {
      lastFocus = document.activeElement;
      box.hidden = false;
      document.body.style.overflow = "hidden";
      show(i);
      document.getElementById("certboxClose").focus();
    }

    function close() {
      box.hidden = true;
      document.body.style.overflow = "";
      if (lastFocus) lastFocus.focus();
    }

    items.forEach((pic) => {
      const i = parseInt(pic.getAttribute("data-cert"), 10);
      pic.addEventListener("click", () => open(i));
      pic.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(i); }
      });
      pic.addEventListener("contextmenu", (e) => e.preventDefault());
    });

    document.getElementById("certboxPrev").addEventListener("click", () => show(idx - 1));
    document.getElementById("certboxNext").addEventListener("click", () => show(idx + 1));
    document.getElementById("certboxClose").addEventListener("click", close);
    box.addEventListener("contextmenu", (e) => e.preventDefault());

    document.addEventListener("keydown", (e) => {
      if (box.hidden) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") show(idx - 1);
      else if (e.key === "ArrowRight") show(idx + 1);
    });

    // localize aria labels
    window.addEventListener("languagechange", () => {
      const t = tr();
      document.getElementById("certboxPrev").setAttribute("aria-label", t.certs_prev);
      document.getElementById("certboxNext").setAttribute("aria-label", t.certs_next);
      document.getElementById("certboxClose").setAttribute("aria-label", t.certs_close);
      if (!box.hidden) titleEl.textContent = items[idx].querySelector("img").alt;
    });
  })();
})();

/* Godseye theme: grey star streaks flying toward the viewer. */
var warpRun = 0;
function warp(on) {
  let c = document.getElementById("warpStars");
  if (!on) { if (c) c.style.display = "none"; cancelAnimationFrame(warpRun); return; }
  if (!c) { c = document.createElement("canvas"); c.id = "warpStars"; c.setAttribute("aria-hidden", "true"); document.body.prepend(c); }
  c.style.display = "block";
  const ctx = c.getContext("2d"), dpr = Math.min(devicePixelRatio || 1, 2);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const stars = Array.from({ length: 1400 }, () => ({ x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: Math.random() }));
  let w, h;
  const fit = () => { w = innerWidth; h = innerHeight; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  fit(); addEventListener("resize", fit);
  cancelAnimationFrame(warpRun);
  const frame = () => {
    ctx.fillStyle = "#000"; ctx.fillRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2, f = Math.max(w, h) / 2;
    for (const s of stars) {
      const pz = s.z + 0.008;
      if (!still) s.z -= 0.0016;
      if (s.z <= 0.02) { s.x = Math.random() * 2 - 1; s.y = Math.random() * 2 - 1; s.z = 1; continue; }
      const a = 1 - s.z;
      ctx.strokeStyle = "rgba(210,215,225," + (a * 0.75) + ")";
      ctx.lineWidth = a * 1.6 + 0.2;
      ctx.beginPath(); ctx.moveTo(cx + s.x / pz * f, cy + s.y / pz * f); ctx.lineTo(cx + s.x / s.z * f, cy + s.y / s.z * f); ctx.stroke();
    }
    warpRun = requestAnimationFrame(frame);
  };
  frame();
}
