export const experience = {
  title: "DevOps Engineer",
  org: "Reltio · Cloud platform · India",
  when: "July 2025 — Present",
  intro: "I joined the cloud platform team in July 2025. The job has two halves of equal weight: running the shared platform, and making it account for what it costs.",
  groups: [
    {
      title: "DevOps",
      points: [
        "Take the India cloud-platform on-call, including weekends: paging, L2 escalations on EKS, workload isolation onto dedicated clusters, and queue-recovery runbooks.",
        "Build alerting: DynamoDB throttling and utilization alarms, PagerDuty paging for router failures, and GCP service-health alerts. Auto-provisioning for DynamoDB alarms, with a least-privilege role in Terraform, is in review.",
        "Rotate database credentials flagged by secret scanning, and configure OIDC and IAM roles for workloads on Azure and GCP. Reviewed workload identity federation as the replacement for static keys.",
        "Provision environments and CI: an Azure performance environment, a Databricks metastore on GCP, and Jenkins CI for Java services. Full automation of the parent job is still open.",
      ],
    },
    {
      title: "FinOps",
      points: [
        "Build virtual tagging: a registry, a BigQuery tag store, and a scheduled runner so every cost line carries an environment, an application, and an owner.",
        "Move EKS compute cost onto AWS split cost allocation behind a flag, with shadow tables so the comparison never touches the live report.",
        "Publish functional ownership so each component has an owner, a baseline, and a Slack alert when its AWS cost moves.",
        "Bring multi-cloud Databricks billing into BigQuery and Grafana, fix the daily AWS cost report, and investigate anomalies on S3, DynamoDB, and SQS.",
      ],
    },
  ],
};

export const skills = [
  {
    title: "DevOps",
    items: ["AWS", "Kubernetes", "Terraform", "Docker", "Linux", "Jenkins", "GitHub Actions", "IAM", "Nginx", "Bash", "On-call"],
  },
  {
    title: "FinOps",
    items: ["Virtual tagging", "Cost allocation", "CUR", "Split cost allocation", "Ownership", "Showback", "Anomaly review"],
  },
  {
    title: "Data and observability",
    items: ["Python", "SQL", "BigQuery", "Athena", "Grafana", "CloudWatch", "PagerDuty", "Lambda", "EventBridge"],
  },
  {
    title: "Also",
    items: ["JavaScript", "C++", "GCP BigQuery", "Cloud Run", "Workload identity", "Azure billing", "Azure IAM", "OIDC"],
  },
];

export const education = {
  degree: "B.Tech, Computer Science and Engineering",
  school: "Lovely Professional University, Punjab",
  dates: "2022 — July 2026",
  cgpa: "8.60",
  status: "Completed July 2026",
  earlier: {
    credential: "Intermediate, Science",
    school: "Narayana Public School, Gonda, Uttar Pradesh",
    dates: "2019 — 2021",
  },
};

export const certificates = [
  {
    name: "Cloud Computing, NPTEL, IIT Kharagpur",
    when: "November 2024",
    href: "https://drive.google.com/file/d/1hsYb9zvoG3SrBsYt4EF4_JeQ_euiyjRs/view?usp=sharing",
  },
  {
    name: "Generative AI for Everyone, DeepLearning.AI",
    when: "March 2024",
    href: "https://drive.google.com/file/d/16QHD_mJIVHK5HfXCT3mcHI3IndnnBudx/view?usp=sharing",
  },
  {
    name: "Introduction to Large Language Models, AWS",
    when: "May 2024",
    href: "https://drive.google.com/file/d/1uO4paXt6CN621ve3-8pc4MhXSrgBPAPB/view?usp=sharing",
  },
  {
    name: "Generative AI with Large Language Models, DeepLearning.AI and AWS",
    when: "June 2024",
    href: "https://drive.google.com/file/d/1hp46p6EWyqez9oVnWUbWvVBfbAKHSSVB/view?usp=sharing",
  },
];

export const upcoming = [
  {
    name: "HashiCorp Certified: Terraform Associate",
    short: "Terraform Associate",
    issuer: "HashiCorp",
    logo: "HashiCorp",
    status: "In progress",
    note: "Coming soon",
  },
  {
    name: "Certified Kubernetes Administrator (CKA)",
    short: "CKA",
    issuer: "The Linux Foundation · CNCF",
    logo: "Kubernetes",
    status: "Coming soon",
    note: "Preparing",
  },
];

export const principles = [
  ["01", "A job that reports success after writing partial data is a failed job."],
  ["02", "Cost changes ship behind a flag, with a shadow comparison and a way back."],
  ["03", "An alert should name the owner who can act."],
];

export const ticker = ["Kubernetes", "Terraform", "Virtual tagging", "AWS CUR", "BigQuery", "Grafana", "On-call", "Jenkins", "IAM", "Athena"];
