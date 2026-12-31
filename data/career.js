/* =====================================================================
 * Career Flow Portfolio Data — Ashish Raj (@ashishraj-eng)
 * ---------------------------------------------------------------------
 * Populated from Google Drive resumes (primary: Ashish_Raj_Resume,
 * updated Dec 30, 2026; cross-checked with Master CV - Data Engineer,
 * Data Scientist, and Forward Deployed Engineer versions).
 * ===================================================================== */

window.CAREER_DATA = {
  showTemplateBanner: false,

  profile: {
    name: "Ashish Raj",
    initials: "AR",
    handle: "@ashishraj-eng",
    title: "Senior Data Engineer",
    tagline: "Data Engineering Lifecycle · Cloud Pipelines · Analytics & Governance",
    summary:
      "Engineer with 6+ years of experience scaling data pipelines using PySpark, Databricks, dbt, and dimensional warehouses across AWS, GCP, and Azure. Currently at PropertyFinder UAE, I own core MENA B2C marketing and identity-resolution data streams end to end—partnering with stakeholders, app/web teams, and data scientists to ship reliable, compliant datasets.",
    location: "India · Remote / Open to Relocation",
    availability: "Open to new opportunities",
    resumePdfUrl: "https://docs.google.com/document/d/1CzyKwb_CD4qEJBpkWlyZmdt2OIpL02D7f6_jJtyvVU4/export?format=pdf",
    links: {
      github: "https://github.com/ashishraj-eng",
      linkedin: "https://www.linkedin.com/in/ashishraj97/",
      email: "mailto:ashishr1997@gmail.com"
    }
  },

  metrics: [
    {
      value: "6+ yrs",
      label: "Data Engineering Lifecycle",
      hint: "AWS, GCP, Azure & modern ELT"
    },
    {
      value: "90%",
      label: "Faster BI Queries",
      hint: "Star & snowflake schema design"
    },
    {
      value: "~41 hrs/wk",
      label: "Compute Reclaimed",
      hint: "Zero-downtime DDL tuning"
    },
    {
      value: "100+",
      label: "Incidents Root-Caused",
      hint: "Marketing & attribution pipelines"
    }
  ],

  // Scannable 30-second "Impact Wins" Bento across all organizations
  impactWins: [
    { metric: "60 → <10m", label: "Reporting Latency", detail: "Snowflake → Redshift migration & QuickSight validation", org: "PropertyFinder", roleId: "propertyfinder-uae", themes: ["cloud", "warehousing"] },
    { metric: "~41 hrs/wk", label: "Compute Reclaimed", detail: "Zero-downtime DDL tuning on top 10% TB-scale tables", org: "PropertyFinder", roleId: "propertyfinder-uae", themes: ["warehousing", "cloud"] },
    { metric: "90%", label: "Faster BI Queries", detail: "Star & snowflake dimensional schemas for US rollout", org: "Accordion", roleId: "accordion-india", themes: ["warehousing", "pipelines"] },
    { metric: "200+", label: "Brands Unified", detail: "Multi-channel CRM, marketing & pricing ELT platform", org: "Razor Group", roleId: "razor-group", themes: ["pipelines", "cloud", "warehousing"] },
    { metric: "80+", label: "ML Scoring Features", detail: "Intent & identity mapping (Snowplow, GA4, Firebase, Kochava)", org: "PropertyFinder", roleId: "propertyfinder-uae", themes: ["analytics-ml", "pipelines"] },
    { metric: "99.73%", label: "Data Reliability", detail: "Automated 3-sigma validation checks across pipelines", org: "Accordion", roleId: "accordion-india", themes: ["governance"] },
    { metric: "185", label: "Dead Assets Retired", detail: "data.ai decommission + 10-wk CEO dashboard gap caught", org: "PropertyFinder", roleId: "propertyfinder-uae", themes: ["governance", "leadership", "pipelines"] },
    { metric: "40%", label: "Migration Efficiency", detail: "AWS DMS pipelines bridging Azure, MySQL & Redshift", org: "Accordion", roleId: "accordion-india", themes: ["cloud", "pipelines"] },
    { metric: "22%", label: "Lead Gap Resolved", detail: "Cross-platform discrepancy & app install outage RCA", org: "PropertyFinder", roleId: "propertyfinder-uae", themes: ["governance", "analytics-ml"] }
  ],

  themes: [
    { id: "pipelines", label: "Data Pipelines & ELT" },
    { id: "cloud", label: "Cloud & Migrations" },
    { id: "warehousing", label: "Modeling & Optimization" },
    { id: "governance", label: "Data Quality & Governance" },
    { id: "analytics-ml", label: "Analytics & ML Features" },
    { id: "leadership", label: "Stakeholders & Leadership" }
  ],

  experience: [
    {
      id: "propertyfinder-uae",
      organization: "PropertyFinder UAE",
      shortName: "PropertyFinder",
      industry: "PropTech · MENA / UAE / EG / GCC",
      location: "Remote – India",
      start: "Nov 2024",
      end: "Present",
      durationLabel: "2+ yrs",
      role: "Senior Software Engineer, Data Engineering",
      scope: "B2C marketing, attribution & identity-resolution streams across MENA markets",
      headline:
        "Owned B2C marketing and attribution data end to end—cutting reporting latency from 60 to under 10 minutes, reclaiming ~41 compute-hours/week, and powering ML lead scoring.",
      highlights: [
        {
          text: "Internalized third-party B2C marketing pipelines across MENA into Dagster, Athena, and Redshift, completing cross-region infrastructure migration to Singapore.",
          themes: ["pipelines", "cloud"]
        },
        {
          text: "Diagnosed I/O bottlenecks across double-digit TB production schemas (top 10% highest-volume tables) and applied zero-downtime distribution/sort-key DDL changes, reclaiming ~41 compute-hours/week (~2,450 min/wk).",
          themes: ["warehousing", "cloud"]
        },
        {
          text: "Migrated backend datasets from Snowflake to Redshift and validated QuickSight against Tableau—cutting reporting latency from 60 to under 10 minutes prior to executive sign-off.",
          themes: ["cloud", "warehousing", "leadership"]
        },
        {
          text: "Built 80+ dbt features spanning consumer intent/behavior signals and cross-source identity mapping (Firebase, GA4, Kochava, Snowplow) feeding revenue-driving ML lead-scoring models.",
          themes: ["analytics-ml", "pipelines"]
        },
        {
          text: "Shipped automated data quality framework for core attribution (freshness monitoring, ownership routing, 8 layered dbt tests, on-call runbook) and root-caused 100+ critical incidents—including an app install-tracking outage and a 22% cross-platform lead discrepancy.",
          themes: ["governance", "leadership"]
        },
        {
          text: "Enforced PII privacy compliance across WhatsApp, call, and email lead pipelines by decrypting sensitive fields once at the edge and storing identifiers exclusively as SHA-256 hashes.",
          themes: ["governance", "pipelines"]
        }
      ],
      themes: ["pipelines", "cloud", "warehousing", "governance", "analytics-ml", "leadership"],
      themeStrength: {
        pipelines: 3,
        cloud: 3,
        warehousing: 3,
        governance: 3,
        "analytics-ml": 3,
        leadership: 2
      },
      progression: [
        { role: "Senior Software Engineer, Data Engineering", period: "Nov 2024 – Present" }
      ],
      story: {
        context:
          "Took end-to-end ownership of PropertyFinder UAE's core B2C marketing and attribution data streams across UAE, Egypt, and GCC markets—addressing compute inefficiency, third-party dependencies, cross-platform lead discrepancies, and executive dashboard trust.",
        actions: [
          "Built a cross-cloud GCP → AWS ingestion pipeline for Google Search Console across GCC markets (BigQuery exports, Cloud Functions, Cloud Storage, S3 auto-copy) modeled with location hierarchies.",
          "Extended Braze with contract lifecycle data to unblock a company-wide Renewals OKR, and delivered market-aware lead-journey analytics into ClickHouse for real-time lead-to-renewal visibility.",
          "Led decommissioning of data.ai ingestion post-Sensor Tower migration—removing 185 dead assets, 7 jobs, and 7 schedules—while uncovering a silent 10-week data-freshness gap across 5 dashboards, including the CEO dashboard.",
          "Standardized incident response with automated freshness monitoring, ownership routing, 8 layered dbt unit and generic tests, and an on-call triage runbook."
        ],
        impact: [
          "Reclaimed ~41 compute-hours/week (~2,450 compute-minutes/wk) via zero-downtime DDL tuning on double-digit TB tables.",
          "Reduced reporting latency from 60 minutes to under 10 minutes through Snowflake → Redshift migration and QuickSight validation.",
          "Resolved 100+ critical production incidents, restoring executive trust across a 22% cross-platform lead discrepancy and an app install-tracking outage.",
          "Delivered 80+ identity and intent dbt features powering ML lead-scoring models, with SHA-256 PII compliance across all lead channels."
        ]
      },
      stack: [
        "Python",
        "SQL",
        "DBT",
        "Dagster",
        "AWS Redshift",
        "AWS S3",
        "Athena",
        "Snowflake",
        "GCP BigQuery",
        "Cloud Functions",
        "ClickHouse",
        "Fivetran",
        "Braze",
        "Snowplow",
        "GA4",
        "Firebase",
        "Kochava",
        "Terraform",
        "GitHub Actions",
        "QuickSight",
        "Tableau"
      ],
      relatedRepos: ["Data-Engineering"]
    },
    {
      id: "razor-group",
      organization: "Razor Group GmbH",
      shortName: "Razor Group",
      industry: "Global E-Commerce Aggregator",
      location: "Remote",
      start: "Jun 2023",
      end: "Oct 2024",
      durationLabel: "1 yr 5 mos",
      role: "Senior Data Engineer",
      scope: "Multi-channel cloud warehouse & ELT platform supporting 200+ global e-commerce brands",
      headline:
        "Scaled cloud warehouse architecture, enterprise data lineage, and automated review-sentiment pipelines across 200+ global e-commerce brands.",
      highlights: [
        {
          text: "Engineered cloud data warehouse architecture and ELT pipelines ingesting structured and semi-structured multi-channel data (CRM, marketing, pricing APIs) for 200+ global e-commerce brands.",
          themes: ["pipelines", "cloud", "warehousing"]
        },
        {
          text: "Architected enterprise data lineage frameworks and unified data dictionaries, improving dataset cataloging, dependency visibility, and compliance audit resolution time.",
          themes: ["governance", "warehousing"]
        },
        {
          text: "Built an automated sentiment-analysis pipeline over unstructured customer review text, mapping negative feedback topics to product SKUs to accelerate inventory fixes and vendor quality alerts.",
          themes: ["analytics-ml", "pipelines"]
        },
        {
          text: "Partnered with analytics teams, business stakeholders, and distributed engineering groups to translate strategic needs into production-ready data products.",
          themes: ["leadership"]
        }
      ],
      themes: ["pipelines", "cloud", "warehousing", "governance", "analytics-ml", "leadership"],
      themeStrength: {
        pipelines: 3,
        cloud: 2,
        warehousing: 3,
        governance: 3,
        "analytics-ml": 2,
        leadership: 2
      },
      progression: [
        { role: "Senior Data Engineer", period: "Jun 2023 – Oct 2024" }
      ],
      story: {
        context:
          "At a fast-scaling aggregator managing 200+ global e-commerce brands, fragmented CRM, marketing, pricing, and customer-review sources needed unified warehouse modeling, reliable lineage, and automated quality signals.",
        actions: [
          "Designed warehouse architecture and ELT pipelines handling both structured transactional records and semi-structured multi-channel API payloads.",
          "Rolled out enterprise data lineage frameworks and unified data dictionaries to give analysts and compliance reviewers end-to-end dependency visibility.",
          "Built an automated NLP sentiment-analysis pipeline mapping negative review themes directly to product SKUs for operations and vendor teams."
        ],
        impact: [
          "Unified multi-channel data ingestion across 200+ global e-commerce brands into a dependable analytical foundation.",
          "Improved dataset discoverability and shortened compliance audit resolution times through centralized lineage and dictionaries.",
          "Enabled faster inventory issue resolution and vendor quality alerts from unstructured customer review feedback."
        ]
      },
      stack: [
        "Python",
        "SQL",
        "Delta Lake",
        "Parquet",
        "ELT Pipelines",
        "CRM & Pricing APIs",
        "NLP / Sentiment Analysis",
        "Data Lineage",
        "Data Dictionaries"
      ],
      relatedRepos: ["Data-Engineering"]
    },
    {
      id: "accordion-india",
      organization: "Accordion India (formerly Merilytics)",
      shortName: "Accordion",
      industry: "Data & Analytics Consulting",
      location: "Hyderabad, India",
      start: "Aug 2020",
      end: "Jun 2023",
      durationLabel: "2 yrs 11 mos",
      role: "Data & IT Consultant",
      scope: "Client engagements: CorePower Yoga US, AT&T, VORYS, Transplace, Function of Beauty",
      headline:
        "Delivered terabyte-scale cloud migrations, Airflow orchestration, PySpark tuning, and dimensional schemas—accelerating BI query performance by 90% and achieving 99.73% reliability.",
      highlights: [
        {
          text: "Led a team of 2 engineers over a 3-month engagement to design and deploy end-to-end pipelines for CorePower Yoga US, enabling real-time marketing analytics and user engagement tracking.",
          themes: ["leadership", "pipelines"]
        },
        {
          text: "Executed terabyte-scale multi-source DB migrations, API redirects, and JSON/XML feeds for AT&T and VORYS; deployed AWS DMS pipelines across Azure, MySQL, and Redshift—improving efficiency by 40%.",
          themes: ["cloud", "pipelines"]
        },
        {
          text: "Orchestrated multi-system DAGs in Apache Airflow for a Function of Beauty US market rollout, designing star and snowflake schemas that accelerated BI query performance by 90%.",
          themes: ["pipelines", "warehousing"]
        },
        {
          text: "Reduced real-time tracking latency for Transplace via PySpark pipeline optimization, SQL tuning, and storage partitioning; delivered BI data marts cutting analytics response time to under 10 minutes.",
          themes: ["warehousing", "pipelines"]
        },
        {
          text: "Established automated 3-sigma data quality validation checks across education platforms, achieving 99.73% data reliability.",
          themes: ["governance"]
        }
      ],
      themes: ["pipelines", "cloud", "warehousing", "governance", "leadership"],
      themeStrength: {
        pipelines: 3,
        cloud: 3,
        warehousing: 3,
        governance: 2,
        "analytics-ml": 1,
        leadership: 3
      },
      progression: [
        { role: "Data & IT Consultant", period: "Aug 2020 – Jun 2023" }
      ],
      story: {
        context:
          "Multi-industry consulting role delivering production pipelines and analytics foundations for enterprise clients spanning telecom (AT&T), legal (VORYS), logistics (Transplace), D2C beauty (Function of Beauty), fitness (CorePower Yoga US), and education.",
        actions: [
          "Recommended and deployed large-scale migration pipelines using AWS DMS across Azure, MySQL, Databricks, and Redshift for JSON/XML API feeds and relational sources.",
          "Optimized PySpark jobs, SQL queries, and storage partitioning for real-time logistics tracking and delivered BI-ready data marts.",
          "Orchestrated interdependent batch workflows in Apache Airflow and built star/snowflake schemas for executive BI workloads.",
          "Led a 2-engineer delivery team with Agile/Jira execution and Git version control."
        ],
        impact: [
          "90% faster BI query performance from star and snowflake dimensional schemas.",
          "40% efficiency improvement deploying AWS DMS cross-cloud migration pipelines.",
          "99.73% data reliability via automated 3-sigma validation checks.",
          "Under 10-minute downstream analytics response time across client BI data marts."
        ]
      },
      stack: [
        "Python",
        "SQL",
        "PySpark",
        "Databricks",
        "Apache Airflow",
        "AWS DMS",
        "AWS Redshift",
        "Azure",
        "MySQL",
        "JSON / XML APIs",
        "Star & Snowflake Schemas",
        "Jira",
        "Git"
      ],
      relatedRepos: ["Data-Engineering", "Powershell-Development", "Django_devProjects"]
    }
  ],

  skills: [
    {
      category: "Cloud & Big Data Platforms",
      items: ["Databricks", "Delta Lake", "AWS Redshift", "S3", "Athena", "Spectrum", "DMS", "Lambda", "GCP BigQuery", "Cloud Storage", "Cloud Functions", "ClickHouse", "Snowflake", "Azure"]
    },
    {
      category: "Languages & Transformation",
      items: ["Python", "SQL (Spark, Redshift, Snowflake)", "PySpark", "dbt (incremental, tests, contracts, macros, SCD2)", "Fivetran", "Stitch", "Linux / Bash", "Parquet", "Avro", "JSON / XML"]
    },
    {
      category: "Orchestration & Observability",
      items: ["Apache Airflow", "Dagster", "GitHub Actions CI/CD", "Terraform", "Git", "Grafana", "Datadog", "Jira"]
    },
    {
      category: "Modeling, Governance & Quality",
      items: ["Dimensional Modeling (Star / Snowflake)", "CDC", "Data Lineage & Dictionaries", "3-Sigma & Freshness Checks", "Incident RCA & Runbooks", "PII Compliance (SHA-256)"]
    },
    {
      category: "Analytics, ML & Reporting",
      items: ["Feature Engineering", "Lead Scoring", "NLP / Sentiment Analysis", "Snowplow", "GA4", "Firebase", "Kochava", "Braze", "Tableau", "QuickSight"]
    }
  ],

  repositories: [
    {
      name: "Data-Engineering",
      url: "https://github.com/ashishraj-eng/Data-Engineering",
      language: "Python · SQL · dbt · Dagster · PySpark · Terraform",
      category: "Featured Proof of Work",
      description:
        "End-to-end local-first DuckDB + dbt + Dagster marketing attribution pipeline (edge SHA-256 PII hashing, dead-letter validation, incremental + SCD2 snapshots, data contracts, blocking 3-sigma/freshness checks), PySpark 4.x attribution job, Terraform AWS lakehouse (S3/Glue/Athena/IAM), sanitized Senior DE case studies, curated utilities, and 4-job GitHub Actions CI.",
      tags: ["DuckDB", "dbt", "Dagster", "PySpark", "Terraform", "AWS Redshift", "SQL", "GitHub Actions"],
      featured: true
    },
    {
      name: "Powershell-Development",
      url: "https://github.com/ashishraj-eng/Powershell-Development",
      language: "PowerShell",
      category: "Ops & Automation",
      description:
        "PowerShell automation scripts built to streamline service manager workflows and eliminate repetitive operational tasks.",
      tags: ["PowerShell", "Service Management", "Automation"],
      featured: false
    },
    {
      name: "Django_devProjects",
      url: "https://github.com/ashishraj-eng/Django_devProjects",
      language: "Python",
      category: "Web & Backend Foundations",
      description:
        "Django-based backend web applications and learning projects exploring MVC patterns, routing, and relational data modeling.",
      tags: ["Python", "Django", "Web"],
      featured: false
    },
    {
      name: "Unity_dev",
      url: "https://github.com/ashishraj-eng/Unity_dev",
      language: "C#",
      category: "Interactive Exploration",
      description:
        "C# scripting and interactive development projects built in Unity.",
      tags: ["C#", "Unity"],
      featured: false
    }
  ],

  credentials: [
    {
      title: "B.E. Civil Engineering",
      issuer: "BITS Pilani (Pilani Campus)",
      period: "2016 – 2020"
    },
    {
      title: "Languages",
      issuer: "English · Hindi · Japanese",
      period: "Professional / Conversational"
    }
  ],

  nextChapter: {
    heading: "What I'm Looking For Next",
    description:
      "Excited to join high-ownership teams tackling large-scale cloud data platforms, cross-system integrations, and analytics reliability—remote or open to relocation.",
    preferences: [
      "Senior / Staff Data Engineer or Analytics Platform roles",
      "Cloud warehouse modernization, dbt/Dagster/Airflow & cross-cloud pipelines",
      "High-impact Forward Deployed / Data Integration engineering partnering directly with stakeholders"
    ]
  }
};
