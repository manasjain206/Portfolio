/* ============================================================
   PORTFOLIO CONTENT
   Edit this file to update the site. Nothing else needs changing.
   Keep the structure; add or remove entries freely.
   ============================================================ */

window.PORTFOLIO = {

  meta: {
    name: "Manas Jain",
    role: "Senior Software Engineer",
    tagline: "Full-stack engineer, platform owner",
    location: "Vapi, Gujarat, India",
    email: "manas.jain20620@gmail.com",
    phone: "+91 89490 39415",
    linkedin: "https://www.linkedin.com/in/manas-jain-206/",
    github: "https://github.com/manasjain206",
    siteTitle: "Manas Jain — Software Engineer",
    siteDescription:
      "Senior Software Engineer at Meril Life Sciences. I build and run internal platforms for medical-device logistics: Django, PostgreSQL, Podman, CI/CD, and the production operations behind them."
  },

  hero: {
    statement:
      "I build the systems that account for medical devices, and I keep them running in production.",
    sub:
      "Senior Software Engineer at Meril Life Sciences. Consignment stock on hospital shelves, barcode scanning in warehouses, stock reconciled against SAP across 27 countries. Main developer of NexGen, an internal Django platform that went from its first commit to more than twenty modules and about 200 users in a year.",
    // The ruled register strip under the statement.
    register: [
      { k: "Platform",      v: "NexGen",        n: "20+ modules, ~200 users" },
      { k: "First commit",  v: "29 Dec 2025",   n: "510 of 692 commits mine" },
      { k: "Test suite",    v: "1,244 tests",   n: "gated by CI/CD" },
      { k: "Production",    v: "17 sites",      n: "deploy, backup, recovery" }
    ]
  },

  about: {
    heading: "Practice",
    columns: [
      "I work the whole path, from the conversation with a business user to the service running at 2 a.m. That means gathering requirements on a call with a warehouse team in South Africa, writing the Django and PostgreSQL behind it, putting it through a pipeline I built, and being the one who finds out why it stopped.",
      "Most of what I build replaces a spreadsheet and an email chain: consignment stock at hospitals, barcode scanning in warehouses, export billing, travel approvals, physician scheduling. The work is unglamorous and exacting — a duplicated serial number or a missed expiry date is a real problem for a real hospital.",
      "The part I care about most is what happens after launch. Backups that were silently saving the wrong database for four months. A page that needed 27 GB of temporary disk for one query. An endpoint submitted 883 times in 81 seconds. Production teaches faster than anything else."
    ]
  },

  // ── Selected work ───────────────────────────────────────────
  // type: platform | product | data | ai | infra
  work: [
    {
      year: "2025—",
      name: "NexGen",
      type: "platform",
      role: "Main developer",
      summary: "An internal Django platform that put more than twenty business processes behind one login.",
      stack: ["Django 5", "PostgreSQL", "Celery", "Redis", "Podman", "GitLab CI"],
      detail: [
        "Replaced spreadsheets, email approvals and older .NET tools with checked uploads, defined workflow steps and an audit record against every change.",
        "Shared platform: Zoho single sign-on, role-based access, a menu scoped to each person's apps, one notification system across all modules, background processing so large uploads never hold up the site.",
        "Redesigned the Django admin across roughly 170 pages, with search and a colour per app.",
        "Security: removed live credentials from the code, stopped signed-in pages being cached by the browser, and closed a path that let a module admin deactivate people outside their module.",
        "Module-level usage analytics with Matomo across 15 modules, so adoption is read per module rather than per page."
      ],
      figures: [["Commits", "510 of 692"], ["Modules", "20+"], ["Users", "~200"]]
    },
    {
      year: "2026—",
      name: "Product Scanning",
      type: "product",
      role: "Sole developer",
      summary: "Sales reps audit consignment stock at South African hospitals from a phone camera.",
      stack: ["Django", "GS1 parsing", "AI fallback", "Celery"],
      detail: [
        "Reads GS1 DataMatrix, QR and GS1-128 codes. A rule-based parser runs first; an AI pass fills in what a damaged label is missing.",
        "Warehouse review, hold, reject and close on each audit, hospital-to-hospital transfers, expiry alerts and overdue reminders.",
        "Excel upload reads Excel, OpenDocument, CSV and HTML-table files and finds columns by heading, so a changed layout doesn't break the import.",
        "Expiry report by hospital, agreed with the South Africa team: each line resolved with a compulsory remark that emails the warehouse and carries into the export."
      ],
      figures: [["Tests", "124"], ["Live since", "Feb 2026"]]
    },
    {
      year: "2026—",
      name: "MeriTrack",
      type: "product",
      role: "Developer, demos, requirements",
      summary: "Consignment tracking for devices held at 131 German hospitals, reconciled against SAP.",
      stack: ["Django", "PostgreSQL", "SAP extracts"],
      detail: [
        "Shows which devices sit on which hospital shelf and compares each scan session with the stock SAP expects.",
        "Covers 131 hospitals, 1,724 products, 11,905 units and about 58,000 SAP postings, with Benelux data loaded.",
        "Wrote the SAP interface specification: five inbound and five outbound interfaces, with missing fields ranked by impact.",
        "Corrected the reports so cancelled sessions no longer count, and cancelling one restores the shelf stock.",
        "Ran the product demo for a prospective Nordic customer, wrote the follow-up minutes, and built the 16-slide product overview with timed speaker notes."
      ],
      figures: [["Hospitals", "131"], ["Units", "11,905"], ["SAP postings", "~58,000"]]
    },
    {
      year: "2026—",
      name: "3PL Consignment",
      type: "product",
      role: "Sole developer",
      summary: "Stock shipped straight from a third-party warehouse to hospitals, tracked through four stages.",
      stack: ["Django", "PostgreSQL", "Barcode capture"],
      detail: [
        "Shipped, delivered, used, invoiced — each stage carrying its own proof: delivery note, proof of delivery, usage form or invoice.",
        "Covers 995 accounts, 28 salespeople and 27 countries. Re-uploading the same report never counts stock twice.",
        "Returns, email reminders, a full audit log, and label reading by phone camera or scanner gun.",
        "Prepared the demo and the presentation for business users."
      ],
      figures: [["Accounts", "995"], ["Countries", "27"], ["Tests", "116"]]
    },
    {
      year: "2026—",
      name: "Proctorship",
      type: "product",
      role: "Sole developer",
      summary: "Scheduling experienced physicians to support heart-valve cases at hospitals that request them.",
      stack: ["Django", "PostgreSQL", "SMTP", "PDF"],
      detail: [
        "Approval, proctor selection, travel emails and after-visit feedback in one flow, live with real proctors since November.",
        "Ranks proctors on expertise, availability, country and language, with public holidays for 38 countries and 21 congresses built into the calendar.",
        "Proctors answer through personal links with no account needed. Up to three can be asked at once; the first to accept is confirmed.",
        "About 40 email texts worded with the business owners, a test mode that keeps mail away from real people, an in-app guide and a training video."
      ],
      figures: [["Tests", "179"], ["Countries", "38"]]
    },
    {
      year: "2026",
      name: "Travel Desk",
      type: "product",
      role: "Sole developer",
      summary: "A corporate travel portal built alone and deployed to production in six weeks.",
      stack: ["Django 5.2", "PostgreSQL 16", "Podman", "SSO"],
      detail: [
        "One trip holds any mix of flights, trains, buses and hotels. The travel agency adds options; policy rules decide who approves.",
        "Policies follow the employee's division, entitlements follow their designation, and every rule result records the policy version it used.",
        "Live fares, train data, maps, bulk upload of master data, an in-app guide and a full audit trail.",
        "About 19,000 lines of Python, with its own release pipeline."
      ],
      figures: [["Tests", "208"], ["To production", "31 Oct"]]
    },
    {
      year: "2026—",
      name: "One Meril GPT",
      type: "ai",
      role: "Access control, cost control, operations",
      summary: "The company's private AI chat service, used by about 400 people a month.",
      stack: ["LibreChat", "LiteLLM", "MongoDB", "pgvector", "MCP"],
      detail: [
        "Set up a LiteLLM gateway so developers use AI coding tools with personal keys and monthly limits, without exposing the main API key.",
        "Built access and cost control: single sign-on, a $40 monthly limit per user, daily limits, deactivation and an admin page.",
        "Wrote a pricing check comparing what users are charged against what the vendor bills — it exposed models charged at the wrong rate.",
        "Operations: moved the 76 GB service to a new disk with about 8 minutes of downtime against a planned 20 to 30, repaired its backups, and wrote the business update for leadership."
      ],
      figures: [["Monthly users", "~400"], ["Spend cap", "$40/user"]]
    },
    {
      year: "2026",
      name: "Persona AI",
      type: "ai",
      role: "Adapted, extended, deployed",
      summary: "Spoken conversation with avatars of company leaders, running on a server with no GPU.",
      stack: ["FastAPI", "Next.js", "Whisper", "Podman", "Voice cloning"],
      detail: [
        "Built on an open-source avatar project: leader profiles from public sources, web search with citations, voice cloning and seven more Indian languages.",
        "Tuning cut a spoken exchange from about 17 seconds to 4–6 on a four-core machine with no graphics card.",
        "Panel mode where several leaders answer in turn as full-body characters, plus an audience panel of up to six AI participants who put questions to them.",
        "Runs against an internal OpenAI-compatible endpoint and a locally hosted voice model, so there is no per-call vendor cost."
      ],
      figures: [["Response", "17s → 4–6s"], ["Languages", "7 added"]]
    },
    {
      year: "2026—",
      name: "HCP Analytics",
      type: "data",
      role: "Author and site administrator",
      summary: "Tableau reporting on Salesforce data — and the fix that made it true.",
      stack: ["Tableau Cloud", "Salesforce", "Person Accounts"],
      detail: [
        "Practitioners-per-account was under-counting because a contact's account is the practitioner's own person account, not the hospital. Relating a second account table through the account-contact relationship gave 251 hospitals and 382 practitioner-to-hospital links.",
        "1,098 of 1,158 practitioners had no billing country. A fallback to the tagged hospital's country, with US, India and UK spellings normalised, took attributed practitioners from 60 to 391.",
        "Replaced a cumulative total that mixed in blank and future-dated months with monthly usage per practitioner and a product-category breakdown.",
        "Administer the Tableau site as well: reconciled 193 accounts against Salesforce records and removed 16 stale or external accounts."
      ],
      figures: [["Attributed", "60 → 391"], ["Accounts audited", "193"]]
    },
    {
      year: "2026",
      name: "Export Billing & Export E2E",
      type: "data",
      role: "Sole developer, first versions",
      summary: "SAP uploads replacing hand-built pivots across more than 80 export markets.",
      stack: ["Django", "PostgreSQL", "SAP extracts"],
      detail: [
        "Export Billing: one upload replaces manual pivots, with KPIs, a world map, trends and PDF export, matched line for line against the .NET system it replaced.",
        "Export E2E: follows every order line from allocation to delivery by combining three SAP extracts with shipment data.",
        "The first version took four days and matched the business owner's manual tracker on all 2,213 lines."
      ],
      figures: [["Markets", "80+"], ["Lines matched", "2,213"]]
    },
    {
      year: "2026—",
      name: "Pipeline & operations",
      type: "infra",
      role: "Designed and own it",
      summary: "The release pipeline, the container registry, and the recovery plan behind every project above.",
      stack: ["GitLab CI", "Podman", "SonarQube", "systemd", "nginx"],
      detail: [
        "Stages: check, smoke test, build, promote, deploy, notify. Only code that has booted and passed its tests reaches the main branch.",
        "Each image is tagged with its commit, migrations are tried on a scratch database first, and a failed health check triggers a rollback. The pipeline can run exactly one approved command as root on production.",
        "Found that only 23 of 151 tests were actually running, and fixed it. The suite now stands at 1,244 and gates every release.",
        "Reused the pipeline for a second product and wrote the guide for copying it to others."
      ],
      figures: [["Pipeline commits", "59 of 61"], ["Merge requests", "120"]]
    },
    {
      year: "2026",
      name: "n8n automation",
      type: "infra",
      role: "Sole author",
      summary: "Recurring business reporting that runs without anyone opening a spreadsheet.",
      stack: ["n8n", "Zoho Cliq / Contacts / Creator", "REST"],
      detail: [
        "Weekly employee-directory report posted to a Zoho Cliq group, used to revoke app access for leavers, built from Zoho Contacts and Cliq user data after the HR API proved out of reach.",
        "Moved the AI-chat side of that report onto its admin API, so it shows active and deactivated users in full instead of a partial database view.",
        "Clinical case-record extract: 4,935 records across 114 fields into Excel. The vendor's built-in paging reported success while returning nothing, so the record cursor is driven explicitly in a fetch-and-continue loop."
      ],
      figures: [["Records extracted", "4,935"], ["Fields", "114"]]
    }
  ],

  // ── Production problems: cause, fix, measured result ────────
  incidents: {
    heading: "Under load",
    intro: "Eight from 2026. Each has a cause, a fix and a number afterwards.",
    rows: [
      {
        date: "Aug",
        problem: "One stock audit was submitted 883 times in 81 seconds, flooding people with email.",
        cause: "The endpoint never checked whether it had already been submitted.",
        fix: "Made submission safe to repeat at four separate layers, with regression tests.",
        result: "One notification per audit"
      },
      {
        date: "Sep",
        problem: "Managers hit an error on the warehouse outbound page.",
        cause: "A query multiplied rows until it needed 27 GB of temporary disk.",
        fix: "Reproduced it against production data and rewrote the counts so the tables no longer multiply.",
        result: "Query cost 53.7M → 1,949"
      },
      {
        date: "Oct",
        problem: "A release passed its tests and then crashed on production.",
        cause: "The tests ran against an empty database, so clashing migrations never showed.",
        fix: "Repaired the migration history and added a trial run against a copy of production's structure on every push.",
        result: "Clashes now stop before release"
      },
      {
        date: "Nov",
        problem: "One reconciliation export held 640–700 MB of memory in the web process.",
        cause: "The whole result set was built before anything was written.",
        fix: "Rewrote it to stream rows, then compared old and new output cell by cell.",
        result: "319 MB → 17 MB, output identical"
      },
      {
        date: "Nov",
        problem: "A security scan listed 46 critical findings.",
        cause: "Duplicate reporting across packages, mixed with real exposure.",
        fix: "Checked each against vendor advisories and wrote the analysis for management.",
        result: "23 unique: 18 real, 4 false, 1 to verify"
      },
      {
        date: "Dec",
        problem: "Median response time had drifted to 2.04 s for every user on the platform.",
        cause: "Abandoned Excel exports holding the live process.",
        fix: "Profiled the running process, then moved exports to background workers.",
        result: "2.04 s → 0.10 s"
      },
      {
        date: "Dec",
        problem: "Nightly backups had been saving the wrong database for about four months.",
        cause: "A silent misconfiguration nobody had cause to check.",
        fix: "Repaired the job, added a guard and alerts, wrote the disaster-recovery runbook and ran the first restore drill.",
        result: "Restore in 5 min 41 s"
      },
      {
        date: "Dec",
        problem: "Warehouse scans were slow and some were lost.",
        cause: "An unindexed lookup on the hot path and a full screen refresh per scan.",
        fix: "Rewrote the lookup and the refresh, and added a page where each warehouse tests its own connection.",
        result: "254 ms → 54 ms; refresh under 80 ms"
      }
    ]
  },

  // ── Capabilities ────────────────────────────────────────────
  skills: {
    heading: "Tools",
    groups: [
      { label: "Languages",   items: ["Python", "JavaScript", "SQL", "Bash", "HTML & CSS", "TypeScript", "Dart"] },
      { label: "Backend",     items: ["Django 5", "Django REST Framework", "Channels & Daphne", "Celery", "Redis", "FastAPI"] },
      { label: "Data",        items: ["PostgreSQL", "indexing & locking", "migrations", "backup & restore", "MongoDB", "pgvector", "MySQL"] },
      { label: "Operations",  items: ["GitLab CI/CD", "Podman", "Container registry", "nginx", "systemd", "Ubuntu", "SonarQube", "Bandit"] },
      { label: "AI systems",  items: ["LiteLLM", "LibreChat", "MCP servers", "Whisper", "Ollama", "self-hosted models"] },
      { label: "Integration", items: ["Zoho OAuth SSO", "SAP extracts", "Salesforce", "n8n", "Matomo", "SMTP"] },
      { label: "Reporting",   items: ["Tableau Cloud", "Salesforce Person Accounts", "Excel & PDF reporting", "dashboard design"] },
      { label: "Domain",      items: ["GS1 barcodes", "consignment stock", "SAP movement types", "expiry tracking", "export billing"] }
    ]
  },

  experience: [
    {
      from: "Dec 2025",
      to: "Present",
      title: "Senior Software Engineer",
      org: "Meril Life Sciences",
      place: "Vapi, Gujarat",
      points: [
        "Main developer of the NexGen platform; built or own most of its modules, its release pipeline and its production operations.",
        "Built the Travel Desk portal end to end and deployed it to production.",
        "Access control, cost control and operations for the company's AI chat service.",
        "Review teammates' merge requests, and have held back releases that would have broken production."
      ]
    },
    {
      from: "Earlier",
      to: "",
      title: "Product Developer",
      org: "Comviva Technologies",
      place: "",
      points: []
    }
  ],

  education: [
    { title: "B.Tech, Information Technology", org: "", year: "" }
  ],

  closing: {
    heading: "Get in touch",
    line: "Open to conversations about platform engineering, production ownership and anything involving messy real-world inventory."
  }
};
