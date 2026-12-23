export const siteUrl = "https://ayushpratapsingh.netlify.app";

export const pages = {
  "/": {
    title: "Ayush Pratap Singh — DevOps Engineer | AWS, Kubernetes, Terraform",
    description:
      "Ayush Pratap Singh is a DevOps engineer in India working on AWS, Kubernetes (EKS), Terraform, CI/CD, on-call, observability, and FinOps cost allocation for a multi-cloud platform at Reltio.",
  },
  "/work": {
    title: "DevOps and FinOps Case Studies — Ayush Pratap Singh",
    description:
      "Eight platform case studies: incident response on EKS, alerting with CloudWatch and PagerDuty, IAM and OIDC, environments and Jenkins CI, virtual tagging, EKS cost allocation, cost ownership, and multi-cloud billing.",
  },
  "/projects": {
    title: "Projects — Ayush Pratap Singh, DevOps and Software Engineer",
    description:
      "Public projects by Ayush Pratap Singh: Docker and Terraform deployments on AWS EC2, a MERN bookstore, an HTTP server in Python, a Unix shell in C++, and machine learning models.",
  },
  "/experience": {
    title: "Experience — Ayush Pratap Singh, DevOps Engineer at Reltio",
    description:
      "DevOps engineer at Reltio since July 2025, working with AWS, Kubernetes, Terraform, Jenkins, and GCP. B.Tech in Computer Science from Lovely Professional University, CGPA 8.60.",
  },
  "/contact": {
    title: "Contact — Ayush Pratap Singh, DevOps Engineer",
    description:
      "Contact Ayush Pratap Singh about DevOps, cloud, SRE, and platform engineering roles: email, phone, LinkedIn, GitHub, and a contact form.",
  },
  notFound: {
    title: "Not found — Ayush Pratap Singh",
    description: "That page is not on this site.",
  },
};

export function caseStudyMeta(study) {
  return {
    title: `${study.title} — ${study.track} case study — Ayush Pratap Singh`,
    description: study.summary,
  };
}
