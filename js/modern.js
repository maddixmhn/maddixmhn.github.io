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
  /* Profile, services and project copy. Overrides the older entries above. */
  Object.assign(dict.en, {
    "site_title": "Mohammad Mehrani | Systems and Security Architect",
    "meta_description": "Mohammad Mehrani (maddix): system design, enterprise security architecture, AI agents and workflow automation, platform engineering, RWA tokenization and mining pool engines.",
    "gate_role": "Systems and security architect · AI automation",
    "gate_desc": "I design, build and run complete systems: the product people use, the agents and automation behind it, the platform under it and the security around it.",
    "hero_eyebrow": "System design | Security architecture | AI automation",
    "hero_title": "I design systems that hold up under load, failure and attack.",
    "hero_desc": "From the first architecture decision to production: threat model, data flow, services, agents, pipelines, monitoring and the runbook your team keeps.",
    "about_p1": "I work as a systems and security architect. I map how a business actually runs, find where it is slow, fragile or exposed, and design the system that fixes it: services, data, access, automation and the controls around them.",
    "about_p2": "My background is infrastructure: Linux, containers, CI/CD and cloud operations. That is why my designs come with deployment, monitoring, backup and an incident plan, and not only a diagram.",
    "quick_role_val": "Systems and Security Architect",
    "quick_exp_val": "Infrastructure, web platforms, AI",
    "quick_focus_val": "Security, agents, automation, RWA",
    "skills_title": "What I design and build",
    "skills_desc": "Six areas of work. Each one ends with something running and documented.",
    "pa_sys": "System design",
    "pa_sys_d": "Architecture for new products and for systems that have outgrown their first version.",
    "pa_sys_0": "Service boundaries, API contracts and event flows",
    "pa_sys_1": "Data models, caching, queues and idempotent processing",
    "pa_sys_2": "Capacity, failure modes and recovery targets (RTO, RPO)",
    "pa_sec": "Enterprise security architecture",
    "pa_sec_d": "Security designed into the organization: people, access, data, network and code.",
    "pa_sec_0": "Zero trust access: SSO, MFA, least privilege, segmentation",
    "pa_sec_1": "Threat modelling with STRIDE and MITRE ATT&CK",
    "pa_sec_2": "Control mapping to ISO 27001, NIST CSF and CIS Controls",
    "pa_auto": "Automation engineering",
    "pa_auto_d": "Repeated work turned into a process that runs, logs and recovers by itself.",
    "pa_auto_0": "Integration of CRM, accounting, messaging and internal tools",
    "pa_auto_1": "Orchestration with n8n, webhooks, queues and schedulers",
    "pa_auto_2": "Retries, approvals and a full audit trail",
    "pa_ai": "AI models and agents",
    "pa_ai_d": "Assistants that answer from your own data and act inside limits you set.",
    "pa_ai_0": "Retrieval (RAG), fine-tuning and private model serving",
    "pa_ai_1": "Tool-using agents over MCP and internal APIs",
    "pa_ai_2": "Evaluation sets, guardrails and cost control",
    "pa_ops": "Platform engineering",
    "pa_ops_d": "The base everything runs on, defined in code.",
    "pa_ops_0": "Kubernetes and Docker, Terraform and Ansible",
    "pa_ops_1": "CI/CD with quality gates, signed images and rollback",
    "pa_ops_2": "Metrics, logs, traces and alerts that mean something",
    "pa_web3": "Tokenization and blockchain systems",
    "pa_web3_d": "Token contracts, custody and the back office that keeps chain and books equal.",
    "pa_web3_0": "RWA tokenization with transfer rules on chain",
    "pa_web3_1": "Token and coin design: supply, vesting, treasury",
    "pa_web3_2": "Mining pool engine and payout ledger",
    "sg_chain": "Blockchain and cryptography",
    "sp_0": "Map",
    "sp_0_d": "Assets, data classes, trust boundaries and identities. Attack surface from outside and inside.",
    "sp_1": "Model",
    "sp_1_d": "Attack paths ranked by impact and likelihood, tied to ATT&CK techniques and business processes.",
    "sp_2": "Harden",
    "sp_2_d": "Identity, segmentation, encryption, secrets, baseline images and egress control.",
    "sp_3": "Test",
    "sp_3_d": "Authorized penetration tests of web, API, network and cloud. Findings with proof, severity and fix.",
    "sp_4": "Detect",
    "sp_4_d": "Central logs, detection rules and alerts mapped to the threat model, with noise removed.",
    "sp_5": "Respond",
    "sp_5_d": "Runbooks, evidence handling, forensics and restore drills with measured recovery time.",
    "sp_ai": "AI security",
    "sp_ai_d": "Agents get the same treatment as staff accounts: scoped credentials, tool allow-lists, human approval for risky actions, defence against prompt injection and data leakage, and a log of every call.",
    "sec_dom_h": "Security domains",
    "sec_dom_d": "Threat intelligence and adversary emulation · vulnerability research and authorized red-team assessment · cloud and Kubernetes security, IAM and multi-cloud architecture · DFIR: memory and network forensics, incident reconstruction · malware analysis and reverse engineering · ICS/OT and SCADA security · cryptography, PKI and privacy engineering · security for financial systems (SWIFT, ISO 8583, HSM) · AI systems: LLM infrastructure and autonomous agents.",
    "sec_fw_h": "Frameworks and standards",
    "sec_fw_d": "MITRE ATT&CK · Diamond Model · Cyber Kill Chain · STRIDE · PASTA · NIST SP 800-61/82 · IEC 62443 · PCI DSS · Zero Trust.",
    "sec_tc_h": "Toolchain",
    "sec_tc_d": "Ghidra, IDA Pro, x64dbg · Burp Suite, Nmap, CALDERA, BloodHound · Wireshark, Zeek, Suricata, Sigma, YARA · Splunk, Volatility, Autopsy, Velociraptor · Qubes OS, Tails, Whonix · PyTorch, CUDA, vLLM, Ray.",
    "sec_ea_h": "Enterprise security architecture (TOGAF ADM)",
    "sec_ea_d": "Security is built into every turn of the TOGAF Architecture Development Method (ADM), not bolted on at the end. Preliminary: set the security principles, governance and risk appetite. A — Vision: name the crown-jewel assets, threat actors and compliance drivers. B — Business: map trust boundaries, roles and data classification onto business processes. C — Information Systems: secure data flows, application controls and identity. D — Technology: segmentation, encryption, key management and hardened baselines. E — Opportunities & Solutions and F — Migration: sequence the controls and the residual-risk decisions. G — Implementation Governance: enforce controls with gates, reviews and a secure SDLC. H — Change Management: feed new threats and incidents back into the cycle. At the centre, Requirements Management keeps every security requirement, risk and control traceable through all phases.",
    "sec_cred_h": "Credentials and licenses",
    "sec_cred_d": "Licensed member of the Electronics & Electro-technic Guild (Union).",
    "security_title": "Security practice",
    "security_desc": "How an engagement runs, from the first map of the attack surface to the drill that proves the response works.",
    "ag_0": "Sales",
    "ag_0_d": "Qualifies leads, drafts quotes from the price list and keeps the CRM current.",
    "ag_1": "Support",
    "ag_1_d": "Answers from approved documents, opens tickets and hands over with full context.",
    "ag_2": "Finance",
    "ag_2_d": "Reads invoices, matches them with orders and flags exceptions before payment.",
    "ag_3": "Human resources",
    "ag_3_d": "Runs onboarding steps, answers policy questions and prepares access requests.",
    "ag_4": "Marketing",
    "ag_4_d": "Turns one brief into drafts per channel, checks brand rules and reports results.",
    "ag_5": "Operations",
    "ag_5_d": "Watches stock, orders and service levels, and proposes the next action.",
    "ag_6": "IT and security",
    "ag_6_d": "Triages alerts, collects evidence and runs approved runbooks.",
    "ag_7": "Management",
    "ag_7_d": "Daily brief with sources: what changed, what is late and what needs a decision.",
    "agents_title": "Agentic workflows by department",
    "agents_desc": "One shared knowledge base and one permission model, with a separate agent for each team. People approve what matters.",
    "rw_h": "RWA tokenization, end to end",
    "rw_0": "Asset and legal wrapper",
    "rw_0_d": "Title, valuation and the entity (SPV) whose claim the token represents. Counsel signs off per jurisdiction.",
    "rw_1": "Token standard",
    "rw_1_d": "ERC-3643 for permissioned securities, ERC-4626 for yield vaults, ERC-20 for utility, ERC-1155 for fractions.",
    "rw_2": "Identity and compliance",
    "rw_2_d": "KYC and AML claims checked inside the transfer function, plus freeze, recovery and holder limits.",
    "rw_3": "Custody and keys",
    "rw_3_d": "MPC or HSM signing, multisig treasury, timelocks and separated issuer, agent and admin roles.",
    "rw_4": "Oracles and proof of reserve",
    "rw_4_d": "Signed valuation and reserve attestations. Minting stops when the feed is stale or reserves fall short.",
    "rw_5": "Issue, service, redeem",
    "rw_5_d": "Primary issuance, distributions by snapshot, burn on redemption and daily reconciliation of chain and ledger.",
    "ch_0": "Token and coin engineering",
    "ch_0_d": "Supply schedule, vesting, fees and governance. For a separate chain: consensus choice, genesis, difficulty retarget, node, wallet, explorer and seed peers.",
    "ch_1": "Applied cryptography",
    "ch_1_d": "Hash functions, Merkle commitments, ECDSA and Ed25519 signatures, HD key derivation (BIP-32, BIP-39), threshold signing and zero-knowledge proofs.",
    "ch_2": "Mining pool core",
    "ch_2_d": "Builds block templates from a full node, serves jobs over Stratum V1 and V2, splits extranonce space, adjusts share difficulty per worker (vardiff) and validates every share.",
    "ch_3": "Rewards and payout",
    "ch_3_d": "PPLNS, PPS+ or FPPS accounting on an append-only ledger, orphan handling, coinbase maturity, batched payouts and a statement each miner can verify.",
    "ch_4": "Pool resilience",
    "ch_4_d": "Regional Stratum endpoints, DDoS protection, duplicate and stale share rejection, and detection of block withholding.",
    "ch_5": "Contract assurance",
    "ch_5_d": "Invariant and fuzz tests, static analysis, an upgrade policy, an independent audit before mainnet and live monitoring after it.",
    "rw_note": "Token issuance and mining are regulated differently in each country. Legal review is part of the plan, and nothing here is an investment offer.",
    "rwa_title": "Real-world assets, tokens and mining engines",
    "rwa_desc": "Scope of work for RWA tokenization, token issuance and proof-of-work pool infrastructure.",
    "nav_security": "Security",
    "nav_agents": "AI",
    "nav_rwa": "RWA",
    "exp_0_role": "Systems and Security Architect",
    "exp_0_p1": "Design systems end to end: requirements, architecture, data flow, security controls, delivery and handover.",
    "exp_0_p2": "Build and harden container platforms with policy enforcement, runtime controls and image scanning.",
    "exp_0_p3": "Run multi-stage CI/CD with quality gates, rollback and audit trails, and infrastructure in Terraform and Ansible.",
    "exp_0_p4": "Set up metrics, logs and alerts so failures are seen and fixed sooner.",
    "exp_0_p6": "Built ARX, n8n automations, Telegram bots and AI agents that answer from maintained knowledge bases.",
    "exp_1_period": "May 2023 - 2024",
    "exp_1_text": "Technical support for infrastructure and cloud services at ParsPack (Abrha), Tehran.",
    "arx_agent_t": "ARX Agent",
    "arx_agent_d": "A camera-first workspace in the browser. Point, pinch or speak, and work with live maps, drawings, engineering and science tools on one screen.",
    "at_0": "Hand and gaze control",
    "at_0_d": "Point, pinch, drag or look to click. Tracking stays in your browser.",
    "at_1": "Live world map",
    "at_1_d": "Flights, earthquakes and natural events on a 3D globe.",
    "at_2": "Cosmos",
    "at_2_d": "A sky you turn and explore with your hands.",
    "at_3": "Engineering board",
    "at_3_d": "Blueprints, shapes and measurements in 3D.",
    "at_4": "Craft studio",
    "at_4_d": "Turns drawings into 3D models for Blender.",
    "at_5": "Glass X-Ray",
    "at_5_d": "Interactive 3D anatomy for learning.",
    "at_6": "ARX Control",
    "at_6_d": "Control-room screens built from widgets.",
    "at_7": "Knowledge graph",
    "at_7_d": "Notes and sources shown as a map of links.",
    "at_8": "MindLab",
    "at_8_d": "Experiments for focus and thinking.",
    "at_9": "Market terminal",
    "at_9_d": "Prices and research tools in one panel.",
    "at_10": "Voice and chat",
    "at_10_d": "Persian voice commands and an agent that uses the tools.",
    "at_11": "Live avatar",
    "at_11_d": "Portrait effects and background blur from the camera.",
    "arx_agent_btn": "Open ARX Agent",
    "arx_desc": "ARX AI is an agent workspace for desktop and web. It plans, uses tools, checks its own work and keeps a record of what it did.",
    "arx_ai_desc": "The screens below are ARX modules: live globe, anatomy, engineering and science.",
    "pf_nebulaclassic": "A knowledge universe in 3D. Every star is a real source, and the chat answers from it.",
    "pf_nebulamod": "The open atlas edition of Nebula, with guided paths through AI courses.",
    "pf_globe": "More than 700 linked notes on a globe you can search and turn.",
    "pf_tamirmonitor": "Car audio journal: buying guides, comparisons and repair knowledge.",
    "pf_whisker": "Self-hosted live chat and CRM in Persian and English, built on Chatwoot.",
    "pf_tradelab": "Market terminal built from live widgets: charts, watchlist, technical rating, news and a trade journal.",
    "theme_maddix": "maddix",
    "theme_arx": "ARX",
    "theme_nebula": "Nebula",
    "theme_github": "GitHub Galaxy",
    "theme_saturn": "Saturn",
    "theme_eye": "Eye",
    "theme_godseye": "Warp",
    "theme_aurora": "Aurora",
    "theme_light": "Light"
  });
  Object.assign(dict.fa, {
    "site_title": "محمد مهرانی | معمار سیستم و امنیت",
    "meta_description": "محمد مهرانی: طراحی سیستم، معماری امنیت سازمانی، ایجنت هوش مصنوعی و اتوماسیون، زیرساخت، توکنایز دارایی واقعی و موتور استخر استخراج.",
    "gate_role": "معمار سیستم و امنیت · اتوماسیون هوش مصنوعی",
    "gate_desc": "سیستم کامل طراحی می‌کنم، می‌سازم و نگه می‌دارم: محصولی که مردم با آن کار می‌کنند، ایجنت و اتوماسیون پشت آن، زیرساخت زیر آن و امنیت دور آن.",
    "hero_eyebrow": "طراحی سیستم | معماری امنیت | اتوماسیون هوش مصنوعی",
    "hero_title": "سیستمی طراحی می‌کنم که زیر بار، خطا و حمله سر پا بماند.",
    "hero_desc": "از اولین تصمیم معماری تا محیط واقعی: مدل تهدید، جریان داده، سرویس‌ها، ایجنت‌ها، پایپ‌لاین، مانیتورینگ و دستورالعملی که دست تیم شما می‌ماند.",
    "about_p1": "کار من معماری سیستم و امنیت است. اول می‌بینم کسب‌وکار واقعا چطور کار می‌کند و کجا کند، شکننده یا بی‌حفاظ است؛ بعد سیستمی طراحی می‌کنم که آن را درست کند: سرویس، داده، دسترسی، اتوماسیون و کنترل‌های دور آن.",
    "about_p2": "پشتوانهٔ من زیرساخت است: لینوکس، کانتینر، CI/CD و عملیات کلاد. برای همین طرح من فقط نمودار نیست؛ استقرار، مانیتورینگ، بکاپ و برنامهٔ حادثه هم دارد.",
    "quick_role_val": "معمار سیستم و امنیت",
    "quick_exp_val": "زیرساخت، پلتفرم وب، هوش مصنوعی",
    "quick_focus_val": "امنیت، ایجنت، اتوماسیون، RWA",
    "skills_title": "چه چیزی طراحی می‌کنم و می‌سازم",
    "skills_desc": "شش حوزهٔ کار. هر کدام به چیزی می‌رسد که اجرا شده و مستند است.",
    "pa_sys": "طراحی سیستم",
    "pa_sys_d": "معماری محصول تازه، یا سیستمی که از نسخهٔ اولش بزرگ‌تر شده.",
    "pa_sys_0": "مرز سرویس‌ها، قرارداد API و جریان رویداد",
    "pa_sys_1": "مدل داده، کش، صف و پردازش بدون اثر تکراری",
    "pa_sys_2": "ظرفیت، حالت‌های خرابی و هدف بازیابی (RTO و RPO)",
    "pa_sec": "معماری امنیت سازمانی",
    "pa_sec_d": "امنیتی که در خود سازمان طراحی شده: افراد، دسترسی، داده، شبکه و کد.",
    "pa_sec_0": "دسترسی Zero Trust: ورود یکپارچه، MFA، حداقل دسترسی، بخش‌بندی شبکه",
    "pa_sec_1": "مدل تهدید با STRIDE و MITRE ATT&CK",
    "pa_sec_2": "تطبیق کنترل‌ها با ISO 27001، NIST CSF و CIS Controls",
    "pa_auto": "مهندسی اتوماسیون",
    "pa_auto_d": "کار تکراری تبدیل به فرایندی که خودش اجرا می‌شود، ثبت می‌کند و از خطا برمی‌گردد.",
    "pa_auto_0": "اتصال CRM، حسابداری، پیام‌رسان و ابزار داخلی",
    "pa_auto_1": "ارکستریشن با n8n، وب‌هوک، صف و زمان‌بند",
    "pa_auto_2": "تلاش دوباره، تایید انسانی و ثبت کامل رویداد",
    "pa_ai": "مدل و ایجنت هوش مصنوعی",
    "pa_ai_d": "دستیاری که از دادهٔ خود شما جواب می‌دهد و در محدوده‌ای که تعیین کرده‌اید عمل می‌کند.",
    "pa_ai_0": "بازیابی دانش (RAG)، تنظیم دقیق مدل و اجرای خصوصی مدل",
    "pa_ai_1": "ایجنت ابزاردار روی MCP و API داخلی",
    "pa_ai_2": "مجموعهٔ ارزیابی، حفاظ خروجی و کنترل هزینه",
    "pa_ops": "مهندسی پلتفرم",
    "pa_ops_d": "پایه‌ای که همه چیز روی آن اجرا می‌شود و با کد تعریف شده.",
    "pa_ops_0": "کوبرنتیز و داکر، Terraform و Ansible",
    "pa_ops_1": "CI/CD با گیت کیفیت، ایمیج امضاشده و بازگشت",
    "pa_ops_2": "متریک، لاگ، تریس و هشدار معنادار",
    "pa_web3": "توکنایز و سیستم‌های بلاکچین",
    "pa_web3_d": "قرارداد توکن، نگهداری کلید و پشتیبانی که زنجیره و دفتر حساب را یکی نگه می‌دارد.",
    "pa_web3_0": "توکنایز دارایی واقعی با قواعد انتقال روی زنجیره",
    "pa_web3_1": "طراحی توکن و کوین: عرضه، آزادسازی، خزانه",
    "pa_web3_2": "موتور استخر استخراج و دفتر پرداخت",
    "sg_chain": "بلاکچین و رمزنگاری",
    "sp_0": "نقشه",
    "sp_0_d": "دارایی‌ها، طبقه‌بندی داده، مرز اعتماد و هویت‌ها. سطح حمله از بیرون و داخل.",
    "sp_1": "مدل تهدید",
    "sp_1_d": "مسیرهای حمله به ترتیب اثر و احتمال، وصل به تکنیک‌های ATT&CK و فرایند کسب‌وکار.",
    "sp_2": "مقاوم‌سازی",
    "sp_2_d": "هویت، بخش‌بندی، رمزگذاری، مدیریت اسرار، ایمیج پایه و کنترل ترافیک خروجی.",
    "sp_3": "آزمون",
    "sp_3_d": "تست نفوذ با مجوز روی وب، API، شبکه و کلاد. هر یافته با مدرک، شدت و راه رفع.",
    "sp_4": "تشخیص",
    "sp_4_d": "لاگ متمرکز، قانون تشخیص و هشدار متناسب با مدل تهدید، بدون سروصدای اضافه.",
    "sp_5": "پاسخ",
    "sp_5_d": "دستورالعمل، نگهداری مدرک، فارنزیک و تمرین بازیابی با زمان اندازه‌گیری‌شده.",
    "sp_ai": "امنیت هوش مصنوعی",
    "sp_ai_d": "با ایجنت مثل حساب کارمند رفتار می‌شود: دسترسی محدود، فهرست ابزار مجاز، تایید انسان برای کار پرخطر، دفاع در برابر تزریق پرامپت و نشت داده، و ثبت همهٔ فراخوانی‌ها.",
    "sec_dom_h": "حوزه‌های امنیت",
    "sec_dom_d": "اطلاعات تهدید و شبیه‌سازی مهاجم · تحقیق آسیب‌پذیری و ارزیابی رد-تیم مجاز · امنیت ابر و Kubernetes، IAM و معماری چندابری · DFIR: فارنزیک حافظه و شبکه و بازسازی رخداد · تحلیل بدافزار و مهندسی معکوس · امنیت ICS/OT و SCADA · رمزنگاری، PKI و مهندسی حریم خصوصی · امنیت سامانه‌های مالی (SWIFT، ISO 8583، HSM) · سامانه‌های هوش مصنوعی: زیرساخت LLM و ایجنت‌های خودمختار.",
    "sec_fw_h": "چارچوب‌ها و استانداردها",
    "sec_fw_d": "MITRE ATT&CK · Diamond Model · Cyber Kill Chain · STRIDE · PASTA · NIST SP 800-61/82 · IEC 62443 · PCI DSS · Zero Trust.",
    "sec_tc_h": "ابزارها",
    "sec_tc_d": "Ghidra, IDA Pro, x64dbg · Burp Suite, Nmap, CALDERA, BloodHound · Wireshark, Zeek, Suricata, Sigma, YARA · Splunk, Volatility, Autopsy, Velociraptor · Qubes OS, Tails, Whonix · PyTorch, CUDA, vLLM, Ray.",
    "sec_ea_h": "معماری امنیت سازمانی (چرخهٔ TOGAF ADM)",
    "sec_ea_d": "امنیت در هر مرحله از چرخهٔ توسعهٔ معماری TOGAF (ADM) تنیده شده، نه چسبانده‌شده در انتها. مقدماتی: تعیین اصول امنیت، حاکمیت و میزان پذیرش ریسک. A — چشم‌انداز: شناسایی دارایی‌های کلیدی، مهاجمان و الزامات انطباق. B — کسب‌وکار: نگاشت مرزهای اعتماد، نقش‌ها و طبقه‌بندی داده روی فرایندهای کسب‌وکار. C — سیستم‌های اطلاعاتی: امن‌سازی جریان داده، کنترل‌های برنامه و هویت. D — فناوری: تفکیک شبکه، رمزنگاری، مدیریت کلید و پایه‌های سخت‌شده. E — فرصت‌ها و راهکارها و F — مهاجرت: ترتیب‌دهی کنترل‌ها و تصمیم‌های ریسک باقی‌مانده. G — حاکمیت پیاده‌سازی: اعمال کنترل‌ها با گیت‌ها، بازبینی و چرخهٔ امن توسعهٔ نرم‌افزار. H — مدیریت تغییر: بازخورد تهدیدها و حوادث تازه به چرخه. در مرکز، مدیریت نیازمندی‌ها هر نیازمندی، ریسک و کنترل امنیتی را در همهٔ مراحل قابل‌ردیابی نگه می‌دارد.",
    "sec_cred_h": "مدارک و مجوزها",
    "sec_cred_d": "دارای مجوز/عضویت اتحادیهٔ الکترونیک و الکتروتکنیک.",
    "security_title": "کار امنیت",
    "security_desc": "روند کار، از اولین نقشهٔ سطح حمله تا تمرینی که نشان می‌دهد پاسخ به حادثه جواب می‌دهد.",
    "ag_0": "فروش",
    "ag_0_d": "سرنخ‌ها را ارزیابی می‌کند، از روی لیست قیمت پیش‌فاکتور می‌نویسد و CRM را به‌روز نگه می‌دارد.",
    "ag_1": "پشتیبانی",
    "ag_1_d": "از سند تاییدشده جواب می‌دهد، تیکت باز می‌کند و با سابقهٔ کامل به انسان تحویل می‌دهد.",
    "ag_2": "مالی",
    "ag_2_d": "فاکتور را می‌خواند، با سفارش تطبیق می‌دهد و مغایرت را پیش از پرداخت نشان می‌دهد.",
    "ag_3": "منابع انسانی",
    "ag_3_d": "مراحل شروع به کار را پیش می‌برد، به سوال‌های آیین‌نامه جواب می‌دهد و درخواست دسترسی آماده می‌کند.",
    "ag_4": "مارکتینگ",
    "ag_4_d": "از یک بریف، پیش‌نویس هر کانال را می‌سازد، قواعد برند را چک می‌کند و نتیجه را گزارش می‌دهد.",
    "ag_5": "عملیات",
    "ag_5_d": "موجودی، سفارش و سطح خدمت را زیر نظر دارد و قدم بعدی را پیشنهاد می‌دهد.",
    "ag_6": "IT و امنیت",
    "ag_6_d": "هشدارها را اولویت‌بندی می‌کند، مدرک جمع می‌کند و دستورالعمل تاییدشده را اجرا می‌کند.",
    "ag_7": "مدیریت",
    "ag_7_d": "گزارش روزانه با منبع: چه عوض شده، چه عقب است و چه تصمیمی لازم است.",
    "agents_title": "گردش کار ایجنتی برای هر بخش سازمان",
    "agents_desc": "یک پایگاه دانش و یک مدل دسترسی مشترک، با ایجنت جدا برای هر تیم. کار مهم را انسان تایید می‌کند.",
    "rw_h": "توکنایز دارایی واقعی، از اول تا آخر",
    "rw_0": "دارایی و پوشش حقوقی",
    "rw_0_d": "مالکیت، ارزش‌گذاری و نهاد حقوقی (SPV) که توکن نمایندهٔ حق آن است. وکیل هر حوزهٔ قضایی تایید می‌کند.",
    "rw_1": "استاندارد توکن",
    "rw_1_d": "ERC-3643 برای اوراق با دسترسی کنترل‌شده، ERC-4626 برای خزانهٔ بازده، ERC-20 برای کاربردی و ERC-1155 برای سهم‌های خرد.",
    "rw_2": "هویت و انطباق",
    "rw_2_d": "احراز هویت و ضدپولشویی در خود تابع انتقال بررسی می‌شود؛ همراه با توقف، بازیابی و سقف دارنده.",
    "rw_3": "نگهداری و کلید",
    "rw_3_d": "امضا با MPC یا HSM، خزانهٔ چندامضایی، قفل زمانی و جدایی نقش ناشر، کارگزار و مدیر.",
    "rw_4": "اوراکل و اثبات ذخیره",
    "rw_4_d": "گواهی امضاشدهٔ ارزش و ذخیره. اگر داده کهنه یا ذخیره کم باشد، ضرب توکن متوقف می‌شود.",
    "rw_5": "انتشار، خدمت، بازخرید",
    "rw_5_d": "عرضهٔ اولیه، توزیع سود با اسنپ‌شات، سوزاندن هنگام بازخرید و تطبیق روزانهٔ زنجیره با دفتر حساب.",
    "ch_0": "مهندسی توکن و کوین",
    "ch_0_d": "برنامهٔ عرضه، آزادسازی، کارمزد و حاکمیت. برای زنجیرهٔ مستقل: انتخاب اجماع، بلاک آغازین، تنظیم سختی، نود، کیف پول، اکسپلورر و نودهای اولیه.",
    "ch_1": "رمزنگاری کاربردی",
    "ch_1_d": "تابع درهم‌ساز، تعهد مرکل، امضای ECDSA و Ed25519، مشتق‌سازی کلید (BIP-32 و BIP-39)، امضای آستانه‌ای و اثبات دانش صفر.",
    "ch_2": "هستهٔ استخر استخراج",
    "ch_2_d": "از نود کامل قالب بلاک می‌سازد، کار را با Stratum V1 و V2 پخش می‌کند، فضای extranonce را تقسیم می‌کند، سختی سهم هر ماینر را تنظیم می‌کند (vardiff) و هر سهم را اعتبارسنجی می‌کند.",
    "ch_3": "پاداش و پرداخت",
    "ch_3_d": "حسابداری PPLNS، PPS+ یا FPPS روی دفتر فقط‌افزودنی، مدیریت بلاک یتیم، بلوغ کوین‌بیس، پرداخت گروهی و صورت‌حسابی که هر ماینر می‌تواند بررسی کند.",
    "ch_4": "پایداری استخر",
    "ch_4_d": "نقطهٔ اتصال Stratum در چند منطقه، دفاع DDoS، رد سهم تکراری و دیررس و تشخیص مخفی‌کردن بلاک.",
    "ch_5": "اطمینان از قرارداد",
    "ch_5_d": "آزمون ناوردا و فاز، تحلیل ایستا، سیاست ارتقا، ممیزی مستقل پیش از شبکهٔ اصلی و پایش زنده بعد از آن.",
    "rw_note": "قانون انتشار توکن و استخراج در هر کشور فرق دارد. بررسی حقوقی بخشی از کار است و این صفحه پیشنهاد سرمایه‌گذاری نیست.",
    "rwa_title": "دارایی واقعی، توکن و موتور استخراج",
    "rwa_desc": "دامنهٔ کار در توکنایز دارایی واقعی (RWA)، انتشار توکن و زیرساخت استخر اثبات کار.",
    "nav_security": "امنیت",
    "nav_agents": "هوش مصنوعی",
    "nav_rwa": "RWA",
    "exp_0_role": "معمار سیستم و امنیت",
    "exp_0_p1": "طراحی سیستم از اول تا آخر: نیازمندی، معماری، جریان داده، کنترل امنیتی، تحویل و آموزش تیم.",
    "exp_0_p2": "ساخت و مقاوم‌سازی پلتفرم کانتینری با سیاست امنیتی، کنترل زمان اجرا و اسکن ایمیج.",
    "exp_0_p3": "CI/CD چندمرحله‌ای با گیت کیفیت، بازگشت و ثبت تغییرات، و زیرساخت با Terraform و Ansible.",
    "exp_0_p4": "راه‌اندازی متریک، لاگ و هشدار تا خطا زودتر دیده و رفع شود.",
    "exp_0_p6": "ساخت ARX، اتوماسیون n8n، ربات تلگرام و ایجنت‌هایی که از پایگاه دانش جواب می‌دهند.",
    "exp_1_period": "می ۲۰۲۳ تا ۲۰۲۴",
    "exp_1_text": "پشتیبانی فنی زیرساخت و سرویس‌های ابری در پارس‌پک (ابرها)، تهران.",
    "arx_agent_t": "ARX Agent",
    "arx_agent_d": "محیط کاری در مرورگر که با دوربین کار می‌کند. اشاره کنید، انگشت‌ها را به هم بزنید یا حرف بزنید و با نقشهٔ زنده، ترسیم و ابزار مهندسی و علمی روی یک صفحه کار کنید.",
    "at_0": "کنترل با دست و نگاه",
    "at_0_d": "اشاره، پینچ، کشیدن یا نگاه برای کلیک. ردیابی در مرورگر شما می‌ماند.",
    "at_1": "نقشهٔ زندهٔ جهان",
    "at_1_d": "پروازها، زمین‌لرزه و رویدادهای طبیعی روی کرهٔ سه‌بعدی.",
    "at_2": "کیهان",
    "at_2_d": "آسمانی که با دست می‌چرخانید و کشف می‌کنید.",
    "at_3": "تختهٔ مهندسی",
    "at_3_d": "نقشهٔ فنی، شکل و اندازه‌گیری سه‌بعدی.",
    "at_4": "کارگاه ساخت",
    "at_4_d": "ترسیم را به مدل سه‌بعدی برای Blender تبدیل می‌کند.",
    "at_5": "ایکس‌ری شیشه‌ای",
    "at_5_d": "آناتومی سه‌بعدی تعاملی برای آموزش.",
    "at_6": "ARX Control",
    "at_6_d": "صفحهٔ اتاق کنترل با ویجت.",
    "at_7": "گراف دانش",
    "at_7_d": "یادداشت و منبع به شکل نقشهٔ ارتباط‌ها.",
    "at_8": "MindLab",
    "at_8_d": "آزمایش‌هایی برای تمرکز و فکر کردن.",
    "at_9": "ترمینال بازار",
    "at_9_d": "قیمت و ابزار تحلیل در یک پنل.",
    "at_10": "صدا و گفتگو",
    "at_10_d": "فرمان صوتی فارسی و ایجنتی که از ابزارها استفاده می‌کند.",
    "at_11": "آواتار زنده",
    "at_11_d": "جلوهٔ چهره و محو پس‌زمینه از دوربین.",
    "arx_agent_btn": "باز کردن ARX Agent",
    "arx_desc": "ARX AI محیط کار ایجنتی برای دسکتاپ و وب است. برنامه می‌ریزد، ابزار به کار می‌برد، کار خودش را بررسی می‌کند و سابقه نگه می‌دارد.",
    "arx_ai_desc": "صفحه‌های زیر ماژول‌های ARX هستند: کرهٔ زنده، آناتومی، مهندسی و علم.",
    "pf_nebulaclassic": "جهان دانش سه‌بعدی. هر ستاره یک منبع واقعی است و گفتگو از همان جواب می‌دهد.",
    "pf_nebulamod": "نسخهٔ اطلس باز نبولا، با مسیر راهنما بین دوره‌های هوش مصنوعی.",
    "pf_globe": "بیش از ۷۰۰ یادداشت پیوندخورده روی کره‌ای که می‌چرخد و جستجو می‌شود.",
    "pf_tamirmonitor": "مجلهٔ تخصصی صوت خودرو: راهنمای خرید، مقایسه و دانش تعمیر.",
    "pf_whisker": "چت آنلاین و CRM روی سرور خودتان، فارسی و انگلیسی، بر پایهٔ Chatwoot.",
    "pf_tradelab": "ترمینال بازار با ویجت زنده: چارت، دیده‌بان، تحلیل تکنیکال، خبر و دفتر معاملات.",
    "theme_maddix": "مدیکس",
    "theme_arx": "ARX",
    "theme_nebula": "سحابی",
    "theme_github": "کهکشان گیت‌هاب",
    "theme_saturn": "زحل",
    "theme_eye": "چشم",
    "theme_godseye": "سفر نوری",
    "theme_aurora": "شفق",
    "theme_light": "روشن"
  });
  dict.en.aria_toggle_theme = "Choose theme";
  dict.fa.aria_switch_lang = "\u062a\u063a\u06cc\u06cc\u0631 \u0632\u0628\u0627\u0646";
  dict.fa.aria_toggle_theme = "انتخاب پوسته";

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
  Object.assign(dict.en, {
    "nav_studio": "Studio",
    "nav_arch": "Architecture",
    "sky_title": "Every building is one day of work",
    "sky_desc": "My GitHub history as a city. The taller the building, the more contributions that day.",
    "nb_desc": "A 3D universe of knowledge. Every star is a real source, and the chat answers from those sources. I designed it twice.",
    "nb_a": "Violet nebula with soft glass panels. 19 October 2026, kept as a design version.",
    "nb_b": "Open star map with room for millions of points. 19 October 2026, live.",
    "nb_btn": "Open Nebula",
    "tg_title": "Security in every phase of the architecture",
    "tg_desc": "The TOGAF Standard, 10th Edition, as I apply it. Phases can start anywhere, repeat and run in parallel. Choose one to see the security work inside it.",
    "st_title": "Describe your project. Watch it take shape.",
    "st_desc": "Write one sentence. This page drafts your site here, and you can send me that draft as your order.",
    "st_label": "Your project in one sentence",
    "st_ph": "A blue dental clinic site called Novin, with online booking",
    "st_build": "Draft my site",
    "st_i0": "Clothing store with online payment",
    "st_i1": "Real estate site with a map",
    "st_i2": "Investment platform with reports",
    "st_order": "Order this project",
    "st_tg": "Send on Telegram",
    "st_again": "Another version",
    "st_desk": "Desktop",
    "st_phone": "Phone",
    "st_try": "Draft your site now",
    "st_more": "Show all"
});
  Object.assign(dict.fa, {
    "nav_studio": "استودیو",
    "nav_arch": "معماری",
    "sky_title": "هر ساختمان، یک روز کار است",
    "sky_desc": "تاریخچه گیت‌هاب من به شکل یک شهر. هر چه ساختمان بلندتر، مشارکت آن روز بیشتر.",
    "nb_desc": "جهان سه‌بعدی دانش. هر ستاره یک منبع واقعی است و گفتگو از همان منابع جواب می‌دهد. دو بار طراحی‌اش کردم.",
    "nb_a": "سحابی بنفش با پنل‌های شیشه‌ای نرم. ۱۹ اکتبر ۲۰۲۶، نسخه طراحی.",
    "nb_b": "نقشه باز ستاره‌ها با جا برای میلیون‌ها نقطه. ۱۹ اکتبر ۲۰۲۶، روی سایت.",
    "nb_btn": "باز کردن نبولا",
    "tg_title": "امنیت در همه مراحل معماری",
    "tg_desc": "استاندارد TOGAF ویرایش ۱۰، به روشی که من اجرا می‌کنم. مراحل می‌توانند از هر جا شروع شوند، تکرار شوند و موازی پیش بروند. یک مرحله را انتخاب کنید تا کار امنیتی آن را ببینید.",
    "st_title": "پروژه‌تان را بنویسید، همین‌جا شکل می‌گیرد.",
    "st_desc": "یک جمله کافی است. همین صفحه پیش‌نویس سایت شما را می‌سازد و می‌توانید همان را به‌عنوان سفارش برایم بفرستید.",
    "st_label": "پروژه شما در یک جمله",
    "st_ph": "سایت آبی کلینیک دندان به نام نوین، با نوبت‌دهی آنلاین",
    "st_build": "پیش‌نویس سایتم را بساز",
    "st_i0": "فروشگاه لباس با پرداخت آنلاین",
    "st_i1": "سایت املاک با نقشه",
    "st_i2": "پلتفرم سرمایه‌گذاری با گزارش",
    "st_order": "سفارش همین پروژه",
    "st_tg": "ارسال در تلگرام",
    "st_again": "یک نسخه دیگر",
    "st_desk": "دسکتاپ",
    "st_phone": "موبایل",
    "st_try": "پیش‌نویس سایت خودت را بساز",
    "st_more": "نمایش همه"
});
  const LANG_KEY = "site_lang";
  const THEME_KEY = "site_theme";
  // name: [icon, swatch]. 3D scenes for these names are in scenes.js (SCENES).
  const THEMES = {
    maddix: ["globe-americas", "radial-gradient(circle at 60% 40%, #9db8ff, #14203f 55%, #050506)"],
    arx: ["box", "linear-gradient(135deg, #c9ced8, #6b7079 42%, #0a0a0c)"],
    nebula: ["stars", "radial-gradient(circle at 50% 44%, #ffe3c0, #ff4d5e 28%, #e8479e 50%, #9a3bd6 72%, #3a2bb0 88%, #07040f)"],
    github: ["github", "linear-gradient(135deg, #ffcc66, #dd88ff 40%, #5588ff 70%, #44ddcc)"],
    eye: ["eye", "radial-gradient(circle, #000 25%, #46d8e6 30%, #0b2b33 80%)"]
  };
  let currentLang = "en";
  let currentTheme = "maddix";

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
      themeIcon.className = "bi bi-" + THEMES[currentTheme][0];
    }
    if (langToggle && tr.aria_switch_lang) {
      langToggle.setAttribute("aria-label", tr.aria_switch_lang);
    }
    if (themeToggle && tr.aria_toggle_theme) {
      themeToggle.setAttribute("aria-label", tr.aria_toggle_theme);
    }
    drawThemeMenu(tr);
  }

  const themeMenu = document.getElementById("themeMenu");
  function drawThemeMenu(tr) {
    if (!themeMenu) return;
    themeMenu.setAttribute("aria-label", tr.aria_toggle_theme);
    if (!themeMenu.children.length) {
      Object.entries(THEMES).forEach(([name, [, swatch]]) => {
        const b = document.createElement("button");
        b.type = "button"; b.dataset.theme = name; b.setAttribute("role", "radio");
        const dot = document.createElement("i"); dot.style.background = swatch;
        b.append(dot, document.createElement("span"));
        b.addEventListener("click", () => { applyTheme(name); openThemeMenu(false); themeToggle.focus(); });
        themeMenu.append(b);
      });
    }
    Array.from(themeMenu.children).forEach((b) => {
      b.lastChild.textContent = tr["theme_" + b.dataset.theme];
      b.setAttribute("aria-checked", String(b.dataset.theme === currentTheme));
    });
  }
  function openThemeMenu(open) {
    themeMenu.hidden = !open;
    themeToggle.setAttribute("aria-expanded", String(open));
    if (open) themeMenu.querySelector('[aria-checked="true"]')?.focus();
  }

  function applyTheme(theme) {
    currentTheme = Object.hasOwn(THEMES, theme) ? theme : "maddix";
    document.documentElement.setAttribute("data-theme", currentTheme === "light" ? "light" : "dark");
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
    document.documentElement.classList.remove("lang-wait");
    updateControlLabels();
  }

  langToggle?.addEventListener("click", () => {
    applyLanguage(currentLang === "en" ? "fa" : "en");
  });
  themeToggle?.addEventListener("click", () => openThemeMenu(themeMenu.hidden));
  themeMenu?.addEventListener("keydown", (e) => {
    const all = Array.from(themeMenu.children), step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (e.key === "Escape") { openThemeMenu(false); themeToggle.focus(); }
    if (step) { e.preventDefault(); all[(all.indexOf(document.activeElement) + step + all.length) % all.length].focus(); }
  });
  document.addEventListener("click", (e) => { if (themeMenu && !themeMenu.hidden && !e.target.closest(".theme-picker")) openThemeMenu(false); });

  const preferredTheme = new URLSearchParams(location.search).get("theme") || getStored(THEME_KEY) || "maddix";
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
    if (!window.THREE || !window.MaddixScenes) return;
    window.MaddixScenes.init(document.getElementById("hero3d"), {
      theme: currentTheme,
      low: lowPowerDevice || saveDataMode,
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
  function initHoverGalleries() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelectorAll("[data-shots]").forEach((el) => {
      const shots = el.dataset.shots.split(",").map((s) => s.trim()).filter(Boolean);
      if (shots.length < 2) return;
      const img = el.querySelector("img");
      if (!img) return;
      let timer = null, idx = 0;
      const info = el.querySelector(".portfolio-info");
      let dots = null;
      if (info) {
        dots = document.createElement("div");
        dots.className = "pf-dots";
        shots.forEach((_, k) => { const d = document.createElement("i"); if (k === 0) d.className = "on"; dots.appendChild(d); });
        info.insertBefore(dots, info.firstChild);
      }
      const show = (n) => {
        idx = (n + shots.length) % shots.length;
        img.src = shots[idx];
        if (dots) Array.prototype.forEach.call(dots.children, (d, k) => d.classList.toggle("on", k === idx));
      };
      let loaded = false;
      const start = () => { if (reduce || timer) return; if (!loaded) { loaded = true; shots.forEach((src) => { new Image().src = src; }); } timer = setInterval(() => show(idx + 1), 900); };
      const stop = () => { clearInterval(timer); timer = null; show(0); };
      el.addEventListener("pointerenter", start);
      el.addEventListener("pointerleave", stop);
    });
  }
  initPortfolioModal();
  initHoverGalleries();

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
  const stars = Array.from({ length: innerWidth < 992 ? 600 : 1400 }, () => ({ x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: Math.random() }));
  let w, h;
  const fit = () => { w = innerWidth; h = innerHeight; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  fit(); onresize = fit;
  cancelAnimationFrame(warpRun);
  const frame = () => {
    ctx.fillStyle = "#000"; ctx.fillRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2, f = Math.max(w, h) / 2;
    for (const s of stars) {
      const pz = s.z + 0.03;
      if (!still) s.z -= 0.0016;
      if (s.z <= 0.02) { s.x = Math.random() * 2 - 1; s.y = Math.random() * 2 - 1; s.z = 1; continue; }
      const a = 1 - s.z;
      ctx.strokeStyle = "rgba(210,215,225," + (a * 0.75) + ")";
      ctx.lineWidth = a * 1.6 + 0.2;
      ctx.beginPath(); ctx.moveTo(cx + s.x / pz * f, cy + s.y / pz * f); ctx.lineTo(cx + s.x / s.z * f, cy + s.y / s.z * f); ctx.stroke();
    }
    if (!still) warpRun = requestAnimationFrame(frame);
  };
  frame();
}
