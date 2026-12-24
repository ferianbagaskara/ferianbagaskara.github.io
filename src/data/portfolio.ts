export interface NavItem {
  id: string;
  label: string;
}

export interface InfrastructureProject {
  title: string;
  tag: string;
  outcome: string;
  stack: string[];
}

export interface PersonalBuild {
  name: string;
  summary: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  impacts: string[];
}

export interface CertificationItem {
  tier: 'SPECIALTY' | 'DEMONSTRATED' | 'ASSOCIATE';
  name: string;
  issuer: string;
  issued: string;
  expires: string;
  credlyUrl: string;
}

export const portfolio = {
  brand: {
    monogram: 'FB',
    domain: 'ferianbagaskara.github.io',
  },
  nav: [
    { id: 'overview', label: 'Overview' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'contact', label: 'Contact' },
  ] as NavItem[],
  overview: {
    name: 'Ferian Bagaskara',
    role: 'Cloud Network Engineer',
    summary: 'Cloud network engineering across on-premises, AWS, and Google Cloud.',
    availability: 'Open to remote and international roles',
    domains: ['On-Premises', 'AWS', 'Google Cloud'],
    experienceYears: '4+ Years Experience',
  },
  projects: [
    {
      title: 'Hybrid Multi-Cloud Banking Network',
      tag: 'MULTI-CLOUD',
      outcome:
        'Enabled flexible workload scaling and development environment provisioning across multi-cloud environments.',
      stack: [
        'AWS Transit Gateway',
        'Google Cloud Interconnect',
        'VPC',
        'DNS',
        'BGP',
      ],
    },
    {
      title: 'Network Observability Pipeline',
      tag: 'OBSERVABILITY',
      outcome:
        'Delivered centralized dashboards and proactive alerting for the on-premises network.',
      stack: ['Python', 'SolarWinds', 'SQL Server', 'Grafana'],
    },
  ] as InfrastructureProject[],
  personalBuilds: [
    {
      name: 'FINANS',
      summary: 'Local-first personal finance web app',
      liveUrl: 'https://ferianbagaskara.github.io/finans-web/',
      githubUrl: 'https://github.com/ferianbagaskara/finans-web',
    },
  ] as PersonalBuild[],
  experience: [
    {
      role: 'Cloud & Network Engineer',
      organization: 'Largest Indonesian Bank',
      period: '2022 – Present',
      impacts: [
        'Designed and implemented hybrid-cloud network connectivity across on-premises, AWS, and Google Cloud environments.',
        'Improved the on-premises network monitoring and alerting system.',
        'Led network assessment, planning, design, and implementation for infrastructure projects.',
      ],
    },
    {
      role: 'IT Technician',
      organization: 'Local Factory',
      period: '2021 – 2022',
      impacts: [
        'Improved network resiliency across the factory computer network.',
        'Designed, planned, and tested a warehouse management system.',
        'Managed end-to-end IT asset inventory and lifecycle operations.',
      ],
    },
  ] as ExperienceItem[],
  certifications: [
    {
      tier: 'SPECIALTY',
      name: 'AWS Certified Advanced Networking – Specialty',
      issuer: 'AWS',
      issued: 'Aug 2026',
      expires: 'Aug 2029',
      credlyUrl:
        'https://www.credly.com/badges/607fe779-6e4a-497d-b19f-d58e037cdae0',
    },
    {
      tier: 'DEMONSTRATED',
      name: 'AWS Application Networking – Demonstrated',
      issuer: 'AWS',
      issued: 'Aug 2026',
      expires: 'Aug 2027',
      credlyUrl:
        'https://www.credly.com/badges/330e1144-c92f-4f96-ab3d-862a4953e6a6',
    },
    {
      tier: 'ASSOCIATE',
      name: 'AWS Certified Solutions Architect – Associate',
      issuer: 'AWS',
      issued: 'Feb 2026',
      expires: 'Feb 2029',
      credlyUrl:
        'https://www.credly.com/badges/80214bb3-e168-43c2-928d-c05558948871',
    },
    {
      tier: 'ASSOCIATE',
      name: 'Cisco Certified Network Associate (CCNA)',
      issuer: 'Cisco',
      issued: 'May 2024',
      expires: 'May 2027',
      credlyUrl:
        'https://www.credly.com/badges/2eb13b9d-2e2c-4de3-9850-d775ed45384e',
    },
  ] as CertificationItem[],
  contact: {
    email: 'ferianbagaskara@gmail.com',
    linkedinLabel: 'linkedin.com/in/ferianbagaskara',
    linkedinUrl: 'https://www.linkedin.com/in/ferianbagaskara/',
    githubLabel: 'github.com/ferianbagaskara',
    githubUrl: 'https://github.com/ferianbagaskara',
  },
  footer: {
    copyright: '© 2026 Ferian Bagaskara',
    location: 'Indonesia · UTC+7',
  },
} as const;
