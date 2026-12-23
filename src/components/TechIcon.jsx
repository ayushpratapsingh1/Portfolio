import {
  siCncf,
  siCplusplus,
  siDatabricks,
  siDocker,
  siFlask,
  siGithub,
  siGithubactions,
  siGnubash,
  siGooglebigquery,
  siGooglecloud,
  siGoogledrive,
  siGrafana,
  siHackerrank,
  siHashicorp,
  siJavascript,
  siJenkins,
  siKubernetes,
  siLeetcode,
  siLinux,
  siMongodb,
  siNextdotjs,
  siNginx,
  siPagerduty,
  siPandas,
  siPython,
  siR,
  siReact,
  siTailwindcss,
  siTerraform,
  siTypescript,
} from "simple-icons";

const brands = {
  Kubernetes: siKubernetes,
  Terraform: siTerraform,
  Docker: siDocker,
  Linux: siLinux,
  Jenkins: siJenkins,
  "GitHub Actions": siGithubactions,
  Nginx: siNginx,
  Bash: siGnubash,
  BigQuery: siGooglebigquery,
  "GCP BigQuery": siGooglebigquery,
  Grafana: siGrafana,
  PagerDuty: siPagerduty,
  Python: siPython,
  GCP: siGooglecloud,
  "Cloud Run": siGooglecloud,
  Databricks: siDatabricks,
  JavaScript: siJavascript,
  TypeScript: siTypescript,
  "C++": siCplusplus,
  React: siReact,
  "Next.js": siNextdotjs,
  Flask: siFlask,
  Pandas: siPandas,
  R: siR,
  MERN: siMongodb,
  Tailwind: siTailwindcss,
  GitHub: siGithub,
  LeetCode: siLeetcode,
  HackerRank: siHackerrank,
  HashiCorp: siHashicorp,
  CNCF: siCncf,
  Drive: siGoogledrive,
};

const cloud = "M6.5 19a4.5 4.5 0 0 1-.5-8.97A6 6 0 0 1 17.6 8.5 5 5 0 0 1 17.5 19h-11Z";
const glyphs = {
  cloud,
  data: "M12 3c4.4 0 8 1.3 8 3v12c0 1.7-3.6 3-8 3s-8-1.3-8-3V6c0-1.7 3.6-3 8-3Zm0 2C8.1 5 6 6 6 6s2.1 1 6 1 6-1 6-1-2.1-1-6-1Zm6 3.4C16.5 9 14.4 9.4 12 9.4S7.5 9 6 8.4V12c0 .5 2.2 1.6 6 1.6s6-1.1 6-1.6V8.4Zm0 6.1c-1.5.6-3.6 1-6 1s-4.5-.4-6-1V18c0 .5 2.2 1.5 6 1.5s6-1 6-1.5v-3.5Z",
  key: "M14.5 3a6.5 6.5 0 0 0-6.2 8.5L3 16.8V21h4.2v-2.2h2.2v-2.2h2.2l1.4-1.4A6.5 6.5 0 1 0 14.5 3Zm2 3a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Z",
  pulse: "M2 12h4l2.5-6 4 12 3-8 1.5 2H22v2h-6l-.6-.8-3.6 9.6L7.8 10.5 7.3 14H2v-2Z",
  linkedin: "M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm2.2 7.3V18h2.6v-7.7H6.2Zm1.3-4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM10.6 10.3V18h2.6v-4c0-1.1.3-2.1 1.6-2.1 1.3 0 1.3 1.2 1.3 2.2V18h2.6v-4.4c0-2.3-.5-3.5-3-3.5-1.2 0-2 .6-2.4 1.2v-1H10.6Z",
  doc: "M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm7 1.5V8h4.5L13 3.5ZM7 12v1.6h10V12H7Zm0 3.4V17h7v-1.6H7Z",
  mail: "M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm1.6 2L12 12.2 19.4 7H4.6ZM20 8.6l-8 5.6-8-5.6V17h16V8.6Z",
  phone: "M6.6 2.5 9.3 2l1.6 4.6-2 1.6a12 12 0 0 0 6.9 6.9l1.6-2 4.6 1.6-.5 2.7A2.6 2.6 0 0 1 19 20C10.7 20 4 13.3 4 5a2.6 2.6 0 0 1 2.6-2.5Z",
};

const generic = {
  AWS: "cloud", "AWS CUR": "cloud", EKS: "cloud", Azure: "cloud", "Azure billing": "cloud", Lambda: "cloud",
  EventBridge: "cloud", CloudWatch: "pulse", "AWS SQS": "cloud", DynamoDB: "data", Athena: "data", SQL: "data",
  IAM: "key", "Azure IAM": "key", OIDC: "key", "Workload identity": "key", "Secret rotation": "key",
  LinkedIn: "linkedin", Resume: "doc", Email: "mail", Phone: "phone",
};

export function hasIcon(name) {
  return Boolean(brands[name] || generic[name]);
}

export default function TechIcon({ name, className = "tech-icon", size }) {
  const brand = brands[name];
  const path = brand ? brand.path : glyphs[generic[name]];
  if (!path) return null;
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      style={brand ? { "--brand": `#${brand.hex}` } : undefined}
    >
      <path d={path} fill="currentColor" />
    </svg>
  );
}

export function StackIcons({ stack }) {
  const names = stack.split(", ").filter(hasIcon);
  if (!names.length) return null;
  return (
    <span className="stack-icons" aria-hidden="true">
      {names.map((name) => <TechIcon key={name} name={name} />)}
    </span>
  );
}

export function Tag({ name }) {
  return (
    <span className="tag">
      <TechIcon name={name} />
      {name}
    </span>
  );
}
