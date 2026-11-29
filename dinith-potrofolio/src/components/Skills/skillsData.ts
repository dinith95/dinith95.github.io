export type SkillPhase = 'build' | 'data' | 'cloud' | 'deploy' | 'monitor' | 'deliver';

export interface SkillCategory {
  id: string;
  title: string;
  phase: SkillPhase;
  skills: { name: string; detail?: string }[];
  projects?: { title: string; href: string }[];
}

/** Lifecycle order: build, data, cloud, deploy, monitor, deliver. */
export const PHASES: SkillPhase[] = ['build', 'data', 'cloud', 'deploy', 'monitor', 'deliver'];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    phase: 'build',
    skills: [
      { name: 'React' },
      { name: 'TypeScript' },
      { name: 'Component-driven UI' },
      { name: 'Responsive design' },
      { name: 'API integration' },
    ],
    projects: [],
  },
  {
    id: 'backend',
    title: 'Backend',
    phase: 'build',
    skills: [
      { name: '.NET (C#)' },
      { name: 'ASP.NET Core Web APIs' },
      { name: 'RESTful service design' },
      { name: 'Authentication and authorization' },
    ],
    projects: [],
  },
  {
    id: 'databases',
    title: 'Databases',
    phase: 'data',
    skills: [
      { name: 'SQL Server', detail: 'Schema design, stored procedures, query optimisation' },
      { name: 'Cosmos DB', detail: 'NoSQL data modelling, partitioning strategy' },
    ],
    projects: [],
  },
  {
    id: 'azure-cloud',
    title: 'Azure Cloud',
    phase: 'cloud',
    skills: [
      { name: 'Azure Functions' },
      { name: 'Azure Storage (Blob, Queue, Table)' },
      { name: 'Azure Key Vault' },
      { name: 'Azure Container Registry' },
      { name: 'Azure Containers' },
    ],
    projects: [],
  },
  {
    id: 'messaging',
    title: 'Messaging & Event-Driven Architecture',
    phase: 'cloud',
    skills: [
      { name: 'Azure Service Bus' },
      { name: 'Azure Event Hubs' },
      { name: 'Asynchronous, decoupled service integration' },
    ],
    projects: [],
  },
  {
    id: 'containers',
    title: 'Containers & Orchestration',
    phase: 'deploy',
    skills: [{ name: 'Docker' }, { name: 'Kubernetes' }, { name: 'Azure Kubernetes Service (AKS)' }],
    projects: [],
  },
  {
    id: 'cicd',
    title: 'CI/CD & DevOps',
    phase: 'deploy',
    skills: [
      { name: 'GitHub Actions' },
      { name: 'Azure DevOps (Pipelines, Repos, Boards)' },
      { name: 'Automated build, test and release workflows' },
    ],
    projects: [],
  },
  {
    id: 'monitoring',
    title: 'Monitoring & Observability',
    phase: 'monitor',
    skills: [
      { name: 'New Relic' },
      { name: 'Azure Application Insights' },
      { name: 'Application performance monitoring (APM)' },
      { name: 'Logging, alerting and production diagnostics' },
    ],
    projects: [],
  },
  {
    id: 'delivery',
    title: 'End-to-end delivery',
    phase: 'deliver',
    skills: [
      { name: 'Requirements' },
      { name: 'Design' },
      { name: 'Development' },
      { name: 'Deployment' },
      { name: 'Production support' },
    ],
    projects: [],
  },
];
