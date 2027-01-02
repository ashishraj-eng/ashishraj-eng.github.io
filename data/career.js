/* =====================================================================
 * Career Flow Portfolio Data — Ashish Raj (@ashishraj-eng)
 * ---------------------------------------------------------------------
 * Single source of truth grounded strictly in:
 *  - Google Drive resumes (primary: Ashish_Raj_Resume, Dec 2026)
 *  - Verified experience details confirmed by Ashish Raj
 *  - Live public GitHub repo: github.com/ashishraj-eng/Data-Engineering
 * ===================================================================== */

window.CAREER_DATA = {
  profile: {
    name: "Ashish Raj",
    initials: "AR",
    handle: "@ashishraj-eng",
    title: "Senior Data Engineer",
    headline:
      "Building scalable data platforms, modern lakehouse architectures and reliable cloud-native data systems.",
    experienceLabel: "6 Years Experience",
    tagline:
      "Python · Advanced SQL · Spark / Databricks · Delta Lake · Snowflake · AWS / GCP · dbt · Airflow / Dagster",
    summary:
      "Senior Data Engineer with 6 years of hands-on experience designing production ETL/ELT pipelines, lakehouse architectures, and dimensional warehouses across AWS, GCP, and Azure. Currently owning MENA B2C marketing, attribution, and cloud data systems at PropertyFinder UAE—focused on scalability, data quality, and measurable reliability.",
    location: "India",
    availability: "Open to Dubai, UAE Relocation & Remote-First Global Roles",
    coreStack: [
      "Python",
      "SQL",
      "Spark / PySpark",
      "Databricks",
      "Delta Lake",
      "Snowflake",
      "AWS",
      "GCP",
      "Airflow",
      "Dagster",
      "dbt"
    ],
    resumePdfUrl:
      "https://docs.google.com/document/d/1CzyKwb_CD4qEJBpkWlyZmdt2OIpL02D7f6_jJtyvVU4/export?format=pdf",
    links: {
      github: "https://github.com/ashishraj-eng",
      linkedin: "https://www.linkedin.com/in/ashishraj97/",
      email: "mailto:ashishr1997@gmail.com"
    }
  },

  metrics: [
    {
      value: "6 yrs",
      label: "Data Engineering",
      hint: "AWS, GCP, Azure & lakehouse"
    },
    {
      value: "~41 hrs/wk",
      label: "Compute Reclaimed",
      hint: "Zero-downtime DDL tuning"
    },
    {
      value: "90%",
      label: "Faster BI Queries",
      hint: "Star & snowflake schemas"
    },
    {
      value: "100+",
      label: "Incidents Root-Caused",
      hint: "Attribution & reliability"
    }
  ],

  impactWins: [
    {
      metric: "60 → <10m",
      label: "Reporting Latency",
      detail: "Snowflake → Redshift migration & QuickSight validation",
      org: "PropertyFinder",
      roleId: "propertyfinder-uae",
      themes: ["cloud", "warehousing"]
    },
    {
      metric: "~41 hrs/wk",
      label: "Compute Reclaimed",
      detail: "Zero-downtime DDL tuning on top 10% TB-scale tables",
      org: "PropertyFinder",
      roleId: "propertyfinder-uae",
      themes: ["warehousing", "cloud"]
    },
    {
      metric: "90%",
      label: "Faster BI Queries",
      detail: "Star & snowflake dimensional schemas for US rollout",
      org: "Accordion",
      roleId: "accordion-india",
      themes: ["warehousing", "pipelines"]
    },
    {
      metric: "200+",
      label: "Brands Unified",
      detail: "Multi-channel CRM, marketing & pricing ELT platform",
      org: "Razor Group",
      roleId: "razor-group",
      themes: ["pipelines", "cloud", "warehousing"]
    },
    {
      metric: "80+",
      label: "ML Scoring Features",
      detail: "Intent & identity mapping (Snowplow, GA4, Firebase, Kochava)",
      org: "PropertyFinder",
      roleId: "propertyfinder-uae",
      themes: ["analytics-ml", "pipelines"]
    },
    {
      metric: "99.73%",
      label: "Data Reliability",
      detail: "Automated 3-sigma validation checks across pipelines",
      org: "Accordion",
      roleId: "accordion-india",
      themes: ["governance"]
    },
    {
      metric: "185",
      label: "Dead Assets Retired",
      detail: "data.ai decommission + 10-wk CEO dashboard gap caught",
      org: "PropertyFinder",
      roleId: "propertyfinder-uae",
      themes: ["governance", "leadership", "pipelines"]
    },
    {
      metric: "40%",
      label: "Migration Efficiency",
      detail: "AWS DMS pipelines bridging Azure, MySQL & Redshift",
      org: "Accordion",
      roleId: "accordion-india",
      themes: ["cloud", "pipelines"]
    },
    {
      metric: "22%",
      label: "Lead Gap Resolved",
      detail: "Cross-platform discrepancy & app install outage RCA",
      org: "PropertyFinder",
      roleId: "propertyfinder-uae",
      themes: ["governance", "analytics-ml"]
    }
  ],

  themes: [
    { id: "pipelines", label: "Data Pipelines & ELT" },
    { id: "cloud", label: "Cloud & Migrations" },
    { id: "warehousing", label: "Lakehouse & Warehousing" },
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
      dagStack: ["Snowflake (2+ yrs)", "GCP", "AWS Redshift", "Dagster", "dbt", "Iceberg (exp.)"],
      keyTenure: [
        "2+ yrs Snowflake (incl. Redshift migration)",
        "GCP Data Pipelines",
        "Apache Iceberg Exposure"
      ],
      headline:
        "Owned B2C marketing, Snowflake/GCP pipelines, and attribution data end to end—cutting reporting latency from 60 to under 10 minutes, reclaiming ~41 compute-hours/week, and powering ML lead scoring.",
      highlights: [
        {
          text: "Worked 2+ years with Snowflake and AWS Redshift, migrating backend datasets from Snowflake to Redshift and validating QuickSight against Tableau—cutting reporting latency from 60 to under 10 minutes prior to executive sign-off.",
          themes: ["cloud", "warehousing", "leadership"]
        },
        {
          text: "Built GCP-based cross-cloud ingestion pipelines for Google Search Console across GCC markets (BigQuery exports, Cloud Functions, Cloud Storage, S3 auto-copy) and gained exposure to Apache Iceberg table formats.",
          themes: ["pipelines", "cloud", "warehousing"]
        },
        {
          text: "Internalized third-party B2C marketing pipelines across MENA into Dagster, Athena, and Redshift, completing cross-region infrastructure migration to Singapore.",
          themes: ["pipelines", "cloud"]
        },
        {
          text: "Diagnosed I/O bottlenecks across double-digit TB production schemas (top 10% highest-volume tables) and applied zero-downtime distribution/sort-key DDL changes, reclaiming ~41 compute-hours/week (~2,450 min/wk).",
          themes: ["warehousing", "cloud"]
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
          "Operated Snowflake datasets for 2+ years and led backend dataset migration from Snowflake to Redshift with QuickSight vs. Tableau parity validation.",
          "Engineered GCP → AWS pipelines for Google Search Console across GCC markets (BigQuery exports, Cloud Functions, Cloud Storage, S3 auto-copy) modeled with location hierarchies; gained exposure to Apache Iceberg table patterns.",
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
        "dbt",
        "Dagster",
        "Snowflake",
        "AWS Redshift",
        "AWS S3",
        "Athena",
        "GCP BigQuery",
        "Cloud Functions",
        "Cloud Storage",
        "Apache Iceberg (Exposure)",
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
      dagStack: ["Python", "SQL", "Delta Lake", "ELT", "Lineage", "NLP"],
      keyTenure: [
        "200+ Global Brands",
        "Enterprise Data Lineage",
        "Automated NLP Pipeline"
      ],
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
      dagStack: ["Databricks (2+ yrs)", "PySpark", "Delta Lake", "Airflow", "AWS DMS", "Redshift"],
      keyTenure: [
        "2+ yrs Databricks & Delta Lake",
        "PySpark & Apache Spark",
        "Lakehouse Development"
      ],
      headline:
        "2+ years building Databricks lakehouse workflows (PySpark, Spark, Delta Lake), cloud migrations, and dimensional schemas—accelerating BI query performance by 90% and achieving 99.73% reliability.",
      highlights: [
        {
          text: "Delivered 2+ years of Databricks data engineering and lakehouse development using Apache Spark, PySpark, and Delta Lake across multi-cloud client engagements.",
          themes: ["warehousing", "pipelines", "cloud"]
        },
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
          "Multi-industry consulting role spanning 2+ years of Databricks, Spark, and Delta Lake lakehouse development alongside cloud migrations and BI foundations for telecom (AT&T), legal (VORYS), logistics (Transplace), D2C beauty (Function of Beauty), fitness (CorePower Yoga US), and education clients.",
        actions: [
          "Built Databricks ETL and Delta Lake lakehouse pipelines with Apache Spark and PySpark across enterprise AWS and Azure environments.",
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
        "Apache Spark",
        "PySpark",
        "Databricks",
        "Delta Lake",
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
      relatedRepos: ["Data-Engineering", "Powershell-Development"]
    }
  ],

  // Technology × Organization matrix (0 = none, 1 = exposure, 2 = secondary, 3 = primary hands-on)
  techMatrix: {
    legend: [
      { lvl: 0, label: "Not used" },
      { lvl: 1, label: "Exposure" },
      { lvl: 2, label: "Secondary" },
      { lvl: 3, label: "Primary" }
    ],
    rows: [
      { name: "Python & SQL", category: "Programming", levels: { "accordion-india": 3, "razor-group": 3, "propertyfinder-uae": 3 } },
      { name: "Apache Spark / PySpark", category: "Big Data", levels: { "accordion-india": 3, "razor-group": 0, "propertyfinder-uae": 1 } },
      { name: "Databricks", category: "Big Data", levels: { "accordion-india": 3, "razor-group": 0, "propertyfinder-uae": 0 } },
      { name: "Delta Lake", category: "Lakehouse", levels: { "accordion-india": 3, "razor-group": 2, "propertyfinder-uae": 0 } },
      { name: "Snowflake", category: "Warehouse", levels: { "accordion-india": 0, "razor-group": 0, "propertyfinder-uae": 3 } },
      { name: "AWS Redshift", category: "Warehouse", levels: { "accordion-india": 3, "razor-group": 0, "propertyfinder-uae": 3 } },
      { name: "Apache Iceberg", category: "Lakehouse", levels: { "accordion-india": 0, "razor-group": 0, "propertyfinder-uae": 1 } },
      { name: "AWS (S3, Athena, DMS, Lambda)", category: "Cloud", levels: { "accordion-india": 3, "razor-group": 0, "propertyfinder-uae": 3 } },
      { name: "GCP (BigQuery, GCS, Functions)", category: "Cloud", levels: { "accordion-india": 0, "razor-group": 0, "propertyfinder-uae": 3 } },
      { name: "Azure", category: "Cloud", levels: { "accordion-india": 2, "razor-group": 0, "propertyfinder-uae": 0 } },
      { name: "Apache Airflow", category: "Orchestration", levels: { "accordion-india": 3, "razor-group": 0, "propertyfinder-uae": 1 } },
      { name: "Dagster", category: "Orchestration", levels: { "accordion-india": 0, "razor-group": 0, "propertyfinder-uae": 3 } },
      { name: "dbt (Tests, Contracts, SCD2)", category: "Transformation", levels: { "accordion-india": 0, "razor-group": 0, "propertyfinder-uae": 3 } },
      { name: "Terraform & GitHub Actions", category: "Infrastructure", levels: { "accordion-india": 1, "razor-group": 1, "propertyfinder-uae": 2 } },
      { name: "Docker", category: "Infrastructure", levels: { "accordion-india": 1, "razor-group": 0, "propertyfinder-uae": 1 } }
    ]
  },

  // 7 structured expertise categories distinguishing Production vs Familiarity/Exposure
  skillCategories: [
    {
      id: "programming",
      icon: "code",
      category: "Programming",
      items: [
        { name: "Python", level: "prod" },
        { name: "SQL (Spark, Redshift, Snowflake)", level: "prod" },
        { name: "Linux / Bash", level: "prod" }
      ]
    },
    {
      id: "big-data",
      icon: "cpu",
      category: "Big Data",
      items: [
        { name: "Apache Spark", level: "prod" },
        { name: "PySpark", level: "prod" },
        { name: "Databricks (2+ yrs)", level: "prod" }
      ]
    },
    {
      id: "lakehouse",
      icon: "layers",
      category: "Lakehouse & Warehousing",
      items: [
        { name: "Delta Lake", level: "prod" },
        { name: "Snowflake (2+ yrs)", level: "prod" },
        { name: "AWS Redshift", level: "prod" },
        { name: "ClickHouse", level: "prod" },
        { name: "Apache Iceberg", level: "exposure" }
      ]
    },
    {
      id: "cloud",
      icon: "cloud",
      category: "Cloud",
      items: [
        { name: "AWS (S3, Athena, DMS, Glue, Lambda)", level: "prod" },
        { name: "GCP (BigQuery, GCS, Functions)", level: "prod" },
        { name: "Azure", level: "familiar" }
      ]
    },
    {
      id: "orchestration",
      icon: "workflow",
      category: "Orchestration",
      items: [
        { name: "Apache Airflow", level: "prod" },
        { name: "Dagster", level: "prod" }
      ]
    },
    {
      id: "transformation",
      icon: "git-merge",
      category: "Transformation & Quality",
      items: [
        { name: "dbt (incremental, tests, contracts, SCD2)", level: "prod" },
        { name: "Fivetran / Stitch / CDC", level: "prod" },
        { name: "3-Sigma & Freshness Checks", level: "prod" },
        { name: "Lineage & SHA-256 PII Compliance", level: "prod" }
      ]
    },
    {
      id: "infra",
      icon: "terminal",
      category: "Infrastructure & CI/CD",
      items: [
        { name: "Git & GitHub Actions CI/CD", level: "prod" },
        { name: "Terraform", level: "familiar" },
        { name: "Docker", level: "familiar" },
        { name: "Grafana / Datadog", level: "familiar" }
      ]
    }
  ],

  // Verified, real GitHub Proof of Work cards (no fake repos or URLs)
  projects: [
    {
      title: "Marketing Attribution & Identity Resolution Pipeline",
      badge: "Flagship · CI Verified",
      category: "Orchestration · ELT · Data Quality",
      repoUrl: "https://github.com/ashishraj-eng/Data-Engineering/tree/main/projects/marketing_attribution",
      problem:
        "Multi-channel ad spend, web events, and CRM leads arrive with PII, malformed rows, and silent upstream gaps—risking broken ROAS reporting and non-compliant raw storage.",
      architecture:
        "Local-first medallion ELT pipeline: edge validation + dead-letter JSONL routing + salted SHA-256 PII hashing → DuckDB raw/silver → blocking Dagster 3-sigma & freshness gates → dbt 1.10+ incremental fact, YAML SCD2 snapshot & analytics marts.",
      decisions: [
        "Hash raw email/phone once at ingestion (ADR 001) so zero raw PII enters storage.",
        "Use incremental delete+insert with 2-day lookback + SCD2 snapshots for idempotency (ADR 002).",
        "Enforce dbt data contracts, unit tests, and blocking Dagster @asset_check gates before materializing marts."
      ],
      impact:
        "Verified in GitHub Actions CI via ruff, pytest, dbt build × 2 (idempotency), and Dagster asset graph loading — zero cloud account required.",
      stack: ["Python", "DuckDB", "dbt 1.10+", "Dagster", "SQL", "GitHub Actions"],
      featured: true
    },
    {
      title: "AWS Medallion Lakehouse Module (Terraform IaC)",
      badge: "Reference IaC · CI Validated",
      category: "Cloud Lakehouse · Security · FinOps",
      repoUrl: "https://github.com/ashishraj-eng/Data-Engineering/tree/main/infra",
      problem:
        "Ad-hoc cloud buckets and unbounded Athena queries lead to accidental public exposure, runaway scan bills, and inconsistent permissions across environments.",
      architecture:
        "Modular Terraform provisioning encrypted, versioned raw/silver/curated/athena-results S3 buckets, Glue Data Catalog database, cost-guarded Athena workgroup, and least-privilege IAM execution role.",
      decisions: [
        "Enforce 10 GiB per-query Athena scan cutoff and S3 lifecycle rules (GLACIER_IR after 90 days; 30-day query expiration).",
        "Scope IAM strictly to project buckets and Glue database — read-only raw, read/write silver & curated."
      ],
      impact:
        "Validated in CI on every push via terraform fmt -check, init -backend=false, and terraform validate.",
      stack: ["Terraform", "AWS S3", "AWS Glue", "Athena", "IAM", "CI/CD"],
      featured: false
    },
    {
      title: "PySpark 4.x Distributed Session Attribution Job",
      badge: "Distributed Compute · CI Verified",
      category: "Spark · Performance Tuning",
      repoUrl: "https://github.com/ashishraj-eng/Data-Engineering/tree/main/spark",
      problem:
        "High-volume clickstream and session datasets suffer from duplicate events, expensive shuffle joins on small dimension tables, and hot-key skew.",
      architecture:
        "PySpark batch job performing deterministic ROW_NUMBER() deduplication, F.broadcast() dimension joins, skew-salting helper, and Parquet output partitioned by (market, event_date).",
      decisions: [
        "Eliminate shuffle overhead via broadcast joins for compact channel dimension lookups.",
        "Provide explicit salting helper for hot keys and partition pruning layout for downstream scans."
      ],
      impact:
        "Unit- and integration-tested in CI using a real local-mode SparkSession (Python 3.12 + Java 17).",
      stack: ["PySpark 4.x", "Apache Spark", "Parquet", "Python", "pytest"],
      featured: false
    },
    {
      title: "Curated AWS/DB Utilities & Redshift XX000 Diagnostics",
      badge: "Production Utilities · 25 Tests",
      category: "Cloud Automation · Reliability",
      repoUrl: "https://github.com/ashishraj-eng/Data-Engineering/tree/main/python",
      problem:
        "Operational workflows like DMS log cleanup, S3 existence validation, Redshift view backups, and serializable isolation failures (XX000) need reliable, repeatable tooling.",
      architecture:
        "Type-hinted Python utilities (Redshift/MySQL connections, DMS Lambda handler, paginated DynamoDB scan, S3 CSV uploads & head_object checks, HTTP uptime alerts) plus SQLFluff-linted Redshift diagnostic SQL.",
      decisions: [
        "Guaranteed connection cleanup, strict head_object error handling (re-raising non-404s), and environment-driven config.",
        "Exclude unmaintained starter stubs into archive/reference_templates/ outside CI."
      ],
      impact:
        "Covered by 25 mocked pytest unit tests, ruff formatting/linting, and sqlfluff Redshift linting in CI.",
      stack: ["Python", "AWS DMS", "S3", "DynamoDB", "Redshift SQL", "pytest", "SQLFluff"],
      featured: false
    }
  ],

  // Secondary public GitHub repos kept honest & compact
  secondaryRepos: [
    {
      name: "Powershell-Development",
      url: "https://github.com/ashishraj-eng/Powershell-Development",
      language: "PowerShell",
      description: "Service manager workflow automations reducing repetitive operational tasks."
    },
    {
      name: "Django_devProjects",
      url: "https://github.com/ashishraj-eng/Django_devProjects",
      language: "Python · Django",
      description: "Early backend web development explorations (MVC patterns, routing, relational models)."
    },
    {
      name: "Unity_dev",
      url: "https://github.com/ashishraj-eng/Unity_dev",
      language: "C# · Unity",
      description: "Earlier interactive C# scripting exploration."
    }
  ],

  // Real sanitized case studies in github.com/ashishraj-eng/Data-Engineering/docs/case_studies/
  caseStudies: [
    {
      num: "01",
      title: "Zero-Downtime Redshift DDL Tuning & XX000 Isolation Debugging",
      theme: "Performance · Skew Diagnosis · Concurrency",
      url: "https://github.com/ashishraj-eng/Data-Engineering/blob/main/docs/case_studies/01_redshift_zero_downtime_ddl_tuning.md"
    },
    {
      num: "02",
      title: "Catching Silent Freshness Gaps with 3-Sigma Monitoring & Runbooks",
      theme: "Data Reliability · Alerting · Incident Response",
      url: "https://github.com/ashishraj-eng/Data-Engineering/blob/main/docs/case_studies/02_silent_freshness_gaps_and_3sigma_monitoring.md"
    },
    {
      num: "03",
      title: "Incremental + SCD2 vs. Full Refresh in Modern ELT",
      theme: "Cost/Latency Trade-offs · Idempotency · Auditability",
      url: "https://github.com/ashishraj-eng/Data-Engineering/blob/main/docs/case_studies/03_incremental_scd2_vs_full_refresh.md"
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
    heading: "Open to Senior Data Engineering Opportunities",
    description:
      "Ready to contribute to high-ownership global data teams—architecting reliable cloud data platforms, modern lakehouses, and analytics systems.",
    preferences: [
      "Dubai / UAE relocation",
      "Remote-first international companies",
      "Senior Data Engineer",
      "Data Platform Engineering",
      "Cloud Data Engineering",
      "Lakehouse Architecture"
    ]
  },

  // Real Before → After outcome visuals (no fabricated baselines)
  impactVisuals: [
    {
      label: "Reporting Latency (Snowflake → Redshift)",
      org: "PropertyFinder UAE",
      beforeLabel: "60 min",
      afterLabel: "<10 min",
      delta: "−83%+",
      beforePct: 100,
      afterPct: 16
    },
    {
      label: "BI Query Time (Star / Snowflake Schemas)",
      org: "Accordion India",
      beforeLabel: "Baseline",
      afterLabel: "90% faster",
      delta: "−90%",
      beforePct: 100,
      afterPct: 10
    },
    {
      label: "data.ai Decommission (Dead Assets Removed)",
      org: "PropertyFinder UAE",
      beforeLabel: "185 assets",
      afterLabel: "0 active",
      delta: "−100%",
      beforePct: 100,
      afterPct: 0
    }
  ],

  // Complete, runnable excerpts from github.com/ashishraj-eng/Data-Engineering
  codeSnippets: {
    dbt: {
      title: "dbt Incremental Fact — Fail-Fast Schema & 2-Day Lookback",
      path: "projects/marketing_attribution/dbt_project/models/marts/fct_attributed_leads.sql",
      url: "https://github.com/ashishraj-eng/Data-Engineering/blob/main/projects/marketing_attribution/dbt_project/models/marts/fct_attributed_leads.sql",
      code: `{{ config(
    materialized='incremental',
    unique_key='lead_id',
    incremental_strategy='delete+insert',
    on_schema_change='fail'
) }}

SELECT
    CAST(lead_id AS VARCHAR) AS lead_id,
    CAST(lead_date AS DATE) AS lead_date,
    CAST(created_ts AS TIMESTAMP) AS created_ts,
    CAST(updated_ts AS TIMESTAMP) AS updated_ts,
    CAST(market AS VARCHAR) AS market,
    CAST(email_sha256 AS VARCHAR) AS email_sha256,
    CAST(phone_sha256 AS VARCHAR) AS phone_sha256,
    CAST(anonymous_user_id AS VARCHAR) AS anonymous_user_id,
    CAST(attributed_channel AS VARCHAR) AS attributed_channel,
    CAST(attributed_campaign_id AS VARCHAR) AS attributed_campaign_id,
    CAST(status AS VARCHAR) AS status,
    CAST(is_converted AS BOOLEAN) AS is_converted,
    CAST(deal_value_usd AS DOUBLE) AS deal_value_usd,
    CAST(intent_score_raw AS DOUBLE) AS intent_score_raw,
    CAST(attribution_model AS VARCHAR) AS attribution_model
FROM {{ ref('int_lead_touchpoints') }}
{% if is_incremental() %}
WHERE updated_ts >= (
    SELECT COALESCE(MAX(updated_ts), TIMESTAMP '1970-01-01 00:00:00') - INTERVAL 2 DAY
    FROM {{ this }}
)
{% endif %}`
    },
    spark: {
      title: "PySpark 4.x — Deterministic Deduplication & Broadcast Join",
      path: "spark/session_attribution.py",
      url: "https://github.com/ashishraj-eng/Data-Engineering/blob/main/spark/session_attribution.py",
      code: `def build_channel_attribution(events_df: Any, channel_dim_df: Any) -> Any:
    """Deduplicate events, enrich via broadcast join, and aggregate daily session metrics."""
    from pyspark.sql import Window
    from pyspark.sql import functions as F

    dedup_window = Window.partitionBy("event_id").orderBy(
        F.to_timestamp("event_ts").desc(),
        F.col("event_name").desc(),
    )

    deduped = (
        events_df.withColumn("_rn", F.row_number().over(dedup_window))
        .filter(F.col("_rn") == 1)
        .drop("_rn")
        .withColumn("event_date", F.to_date("event_ts"))
        .withColumn("channel_norm", F.lower(F.trim(F.col("channel"))))
    )

    channel_lookup = (
        channel_dim_df.withColumn("channel_norm", F.lower(F.trim(F.col("channel"))))
        .select("channel_norm", "channel_group")
        .dropDuplicates(["channel_norm"])
    )
    enriched = deduped.join(
        F.broadcast(channel_lookup),
        on="channel_norm",
        how="left",
    )

    return enriched.groupBy("market", "event_date", "channel_norm", "channel_group").agg(
        F.count("*").alias("total_events"),
        F.countDistinct("anonymous_user_id").alias("unique_users"),
        F.sum(F.when(F.col("event_name") == "lead_submit", 1).otherwise(0)).alias("lead_submits"),
    )`
    },
    redshift: {
      title: "Redshift XX000 — Serializable Isolation Conflict Diagnostics",
      path: "redshift/debug_serializable_isolation_violations.sql",
      url: "https://github.com/ashishraj-eng/Data-Engineering/blob/main/redshift/debug_serializable_isolation_violations.sql",
      code: `-- 1. Inspect the exact interleaving of statements across all conflicting transactions.
SELECT
    xid,
    starttime,
    BTRIM(text) AS statement_text
FROM svl_statementtext
WHERE xid IN (100001, 100002)
ORDER BY starttime;

-- ... (Query 2 joins AWS Labs admin.v_get_tbl_reads_and_writes — see full file on GitHub)

-- 3. Confirm which conflicting transaction Redshift aborted.
SELECT
    table_id,
    xact_id,
    process_id,
    xact_start_ts,
    abort_time
FROM stl_tr_conflict
WHERE xact_id IN (100001, 100002)
ORDER BY xact_start_ts;

-- 4. Resolve the table_id from the error/conflict log to a schema and table name.
SELECT
    table_id,
    schema,
    "table" AS tbl_name,
    diststyle,
    sortkey1,
    tbl_rows
FROM svv_table_info
WHERE table_id = 123456;

-- ... (See full file on GitHub for remaining diagnostic query)`
    }
  }
};
