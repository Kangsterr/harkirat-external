// Web version of the resume at /resume. The PDF lives in public/files/harkirat-kaur-resume.pdf.
// Keep both in sync when the resume changes. Phone number stays off the site.
export const SUMMARY =
  "Data scientist with 6+ years of product analytics and machine learning experience, specializing in end-to-end pipelines, A/B experimentation and impact analysis. Strong track record of partnering with product and engineering teams to launch data-driven features and streamline operations. Generated over $100M in total business value through revenue growth and cost optimization.";

export type Role = { title: string; dates: string; bullets: string[] };
export type Job = { company: string; place: string; color: string; roles: Role[] };

export const JOBS: Job[] = [
  {
    company: "JPMorgan Chase",
    place: "Dallas, TX",
    color: "#7a4a2a",
    roles: [
      {
        title: "Quantitative Research VP",
        dates: "Aug 2025 – Present",
        bullets: [
          "Developed and validated **Probability of Default (PD)** models using logistic regression for wholesale credit risk, incorporating borrower financials and macroeconomic stress scenarios; backtested model calibration to support CCAR capital planning.",
          "Shipped a centralized data catalog web app for **160+ datasets** that increased user adoption of self-serve analytics by **3.5x** within 6 months.",
          "Designed an **LLM**-based workflow to generate and refine data definitions across **2,000+ attributes**, with governance controls to reduce feature discovery and selection time for model development.",
          "Built AI tools to automate data transformation and retrieval processes, reducing **20+ hours** of manual effort weekly.",
          "Built a **code review nudge** that sends LLM-summarized review notifications to Teams groups, speeding up review cycles.",
          "Established data quality, sourcing and distribution standards across Quantitative Research, improving inputs to credit risk models covering **$300B+** in loan exposure.",
        ],
      },
    ],
  },
  {
    company: "Amazon Web Services",
    place: "Seattle, WA",
    color: "#232f3e",
    roles: [
      {
        title: "Analytics Manager (Data Science)",
        dates: "Dec 2022 – Aug 2025",
        bullets: [
          "Drove **$50M** in AWS cost savings by developing an **LLM**-powered solution that automated business insights and surfaced underutilized internal EC2 capacity, with self-service dashboards for real-time monitoring.",
          "Led a business performance analysis that influenced the investment strategy of a **$360M ARR** service, and designed a migration strategy that successfully transitioned customers representing **$127M** in revenue.",
          "Prevented **$38M** in potential revenue churn by developing and deploying an **ML-based anomaly detection** system on SageMaker. The system identified at-risk customers through usage pattern analysis in an interactive QuickSight dashboard.",
          "Shaped product planning and annual goal targets by building a **forecasting** model to predict customer-level AWS usage; identified customers above/below targets and supported roadmap development through actionable gap-to-goal insights.",
          "Led an **A/B test** to quantify Amazon Q's impact on Lightsail adoption, informing the decision to launch the feature.",
          "Built a rule-based **fraud scoring** system from historical fraud patterns and user behavior, reaching **92% precision**; scores fed downstream ML models and removed fraudulent activity from executive revenue reporting.",
          "Identified under-billing in customer data transfer revenue, uncovering a **$40M** loss for AWS. Developed a monitoring tool in a Tableau dashboard to detect and highlight impacted customers.",
        ],
      },
      {
        title: "Business Intelligence Engineer I",
        dates: "Nov 2020 – Dec 2022",
        bullets: [
          "Built the first-ever product instrumentation pipeline to capture feature usage events across DynamoDB systems using **PySpark** and AWS Glue; enabled real-time dashboarding and A/B test analysis. Template adopted org-wide by **4+ product teams**.",
          "Led the revamp of legacy ETL code, reducing processing time by 30 hours and improving overall efficiency by **43%**.",
          "Implemented Lambda Python scripts for automated ETL and report alerts, reducing on-call monitoring time by **18%**.",
        ],
      },
    ],
  },
];

export const EDUCATION = [
  { school: "The University of Texas at Dallas", degree: "M.S. Business Analytics, specialization in Data Science", dates: "Aug 2018 – May 2020" },
  { school: "University of Mumbai, India", degree: "Bachelor of Management Studies, specialization in Statistics and Economics", dates: "Jul 2014 – Apr 2017" },
];

export const SKILLS = [
  { label: "Methodology", items: ["Data modeling", "ETL/ELT", "A/B testing", "Statistical analysis", "Agentic AI frameworks", "LLMs", "Classification", "Decision trees", "Linear/logistic regression", "Anomaly detection", "Time series forecasting", "Causal inference"] },
  { label: "Tools & languages", items: ["SQL", "Python", "R", "Git", "dbt", "SageMaker", "AWS", "Redshift", "Glue", "Athena", "S3", "Lake Formation", "Lambda", "PySpark", "Tableau", "Power BI", "QuickSight", "Plotly", "Excel"] },
];
