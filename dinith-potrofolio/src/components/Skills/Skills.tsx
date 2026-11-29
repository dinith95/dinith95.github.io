import { useState } from 'react';
import type { ReactNode } from 'react';
import { Activity, ArrowRight, Cloud, Cube, DataTransferBoth, Database, GitMerge, Laptop, Rocket, Server } from 'iconoir-react';
import { PHASES, SKILL_CATEGORIES } from './skillsData';
import type { SkillCategory, SkillPhase } from './skillsData';
import './Skills.css';

const ICONS: Record<string, ReactNode> = {
  frontend: <Laptop />,
  backend: <Server />,
  databases: <Database />,
  'azure-cloud': <Cloud />,
  messaging: <DataTransferBoth />,
  containers: <Cube />,
  cicd: <GitMerge />,
  monitoring: <Activity />,
  delivery: <Rocket />,
};

type Filter = 'all' | SkillPhase;
const FILTERS: Filter[] = ['all', ...PHASES];

const capitalise = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

function ProjectLinks({ projects }: { projects: NonNullable<SkillCategory['projects']> }) {
  return (
    <p className="Skills-projects">
      See it in action:{' '}
      {projects.map((project, index) => (
        <span key={project.href}>
          {index > 0 && <span aria-hidden="true"> · </span>}
          <a className="Skills-project-link" href={project.href}>
            {project.title}
          </a>
        </span>
      ))}
    </p>
  );
}

function Skills() {
  const [filter, setFilter] = useState<Filter>('all');

  return (
    <section className="Skills-section" id="skills" aria-labelledby="Skills-heading">
      <header className="Skills-header">
        <div className="Skills-header-copy">
          <div className="Skills-eyebrow">
            <span className="Skills-eyebrow-rule" aria-hidden="true" />
            <span>What I work with</span>
          </div>
          <h2 className="Skills-heading" id="Skills-heading">
            Skills
          </h2>
          <p className="Skills-subtitle">End-to-end delivery — from requirements to production.</p>
        </div>

        <ol className="Skills-lifecycle" aria-label="Delivery lifecycle">
          {PHASES.map((phase, index) => (
            <li key={phase} className="Skills-lifecycle-step">
              <span className={phase === 'deliver' ? 'is-last' : undefined}>{phase}</span>
              {index < PHASES.length - 1 && <ArrowRight aria-hidden="true" />}
            </li>
          ))}
        </ol>
      </header>

      {/* Mobile only: narrows the single column by lifecycle stage. Hidden from 768px up. */}
      <div className="Skills-filter">
        <span className="Skills-filter-label" id="Skills-filter-label">
          Filter by lifecycle stage
        </span>
        <div className="Skills-pills" role="group" aria-labelledby="Skills-filter-label">
          {FILTERS.map((id) => (
            <button
              key={id}
              type="button"
              className={`Skills-pill ${filter === id ? 'is-active' : ''}`}
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
            >
              {capitalise(id)}
            </button>
          ))}
        </div>
      </div>

      <ul className="Skills-grid">
        {SKILL_CATEGORIES.map((category, index) => {
          const isDelivery = category.id === 'delivery';
          const isHidden = filter !== 'all' && filter !== category.phase;
          const hasDetails = category.skills.some((skill) => skill.detail);
          const number = String(index + 1).padStart(2, '0');

          return (
            <li
              key={category.id}
              className={`Skills-card ${isDelivery ? 'is-delivery' : ''} ${isHidden ? 'is-filtered-out' : ''}`}
            >
              <div className="Skills-card-head">
                <span className="Skills-card-icon" aria-hidden="true">
                  {ICONS[category.id]}
                </span>
                <div className="Skills-card-meta">
                  <span className="Skills-card-number">
                    {number} / {category.phase}
                  </span>
                  <h3 className="Skills-card-title">{category.title}</h3>
                </div>
              </div>

              {isDelivery ? (
                <ol className="Skills-stages" aria-label="Delivery stages">
                  {category.skills.map((skill, stage) => (
                    <li key={skill.name} className="Skills-stage">
                      <span className="Skills-stage-number" aria-hidden="true">
                        {String(stage + 1).padStart(2, '0')}
                      </span>
                      <span className="Skills-stage-label">{skill.name}</span>
                    </li>
                  ))}
                </ol>
              ) : hasDetails ? (
                <ul className="Skills-details">
                  {category.skills.map((skill) => (
                    <li key={skill.name} className="Skills-detail">
                      <span className="Skills-detail-name">{skill.name}</span>
                      {skill.detail && <span className="Skills-detail-text">{skill.detail}</span>}
                    </li>
                  ))}
                </ul>
              ) : (
                <ul className="Skills-chips">
                  {category.skills.map((skill) => (
                    <li key={skill.name} className="Skills-chip">
                      <span className="Skills-chip-dot" aria-hidden="true" />
                      <span>{skill.name}</span>
                    </li>
                  ))}
                </ul>
              )}

              {category.projects && category.projects.length > 0 && (
                <ProjectLinks projects={category.projects} />
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default Skills;
