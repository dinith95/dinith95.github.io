import { useState } from 'react';
import type { ReactNode } from 'react';
import {
  Activity,
  ArrowUp,
  Cloud,
  Cube,
  DataTransferBoth,
  Database,
  GitMerge,
  Laptop,
  RefreshDouble,
  Server,
} from 'iconoir-react';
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
};

const DELIVERY_ID = 'delivery';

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
  const delivery = SKILL_CATEGORIES.find((category) => category.id === DELIVERY_ID);
  // The delivery process is not a card: it follows the skills and belongs to the deliver stage.
  const showProcess = filter === 'all' || filter === 'deliver';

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
      </header>

      {/* Lifecycle stages double as a filter: pick one to show only its categories. */}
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

      <ul className={`Skills-grid ${filter === 'deliver' ? 'is-filtered-out' : ''}`}>
        {SKILL_CATEGORIES.map((category, index) => {
          if (category.id === DELIVERY_ID) return null;

          const isHidden = filter !== 'all' && filter !== category.phase;
          const hasDetails = category.skills.some((skill) => skill.detail);
          const number = String(index + 1).padStart(2, '0');

          return (
            <li key={category.id} className={`Skills-card ${isHidden ? 'is-filtered-out' : ''}`}>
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

              {hasDetails ? (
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

      {delivery && (
        <section
          className={`Skills-process ${showProcess ? '' : 'is-filtered-out'}`}
          aria-labelledby="Skills-process-heading"
        >
          <div className="Skills-process-head">
            <div className="Skills-process-title">
              <span className="Skills-process-number">
                {String(SKILL_CATEGORIES.indexOf(delivery) + 1).padStart(2, '0')} / {delivery.phase}
              </span>
              <h3 className="Skills-process-heading" id="Skills-process-heading">
                {delivery.title}
              </h3>
            </div>
            <p className="Skills-process-sub">From requirements to production support, and back again.</p>
          </div>

          <div className="Skills-process-wrap">
            <ol className="Skills-process-steps" aria-label="Delivery process, repeated each iteration">
              {delivery.skills.map((step, index) => (
                <li
                  key={step.name}
                  className={`Skills-step ${index === delivery.skills.length - 1 ? 'is-last' : ''}`}
                >
                  <span className="Skills-step-node" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="Skills-step-label">{step.name}</span>
                </li>
              ))}
            </ol>

            {/* Decorative return path from the last step back to the first. */}
            <div className="Skills-loop" aria-hidden="true">
              <ArrowUp className="Skills-loop-arrow" />
              <span className="Skills-loop-label">Iterate</span>
            </div>
          </div>

          <p className="Skills-process-note">
            <RefreshDouble aria-hidden="true" />
            <span>
              What production teaches feeds straight back into requirements, so every release starts the
              next iteration.
            </span>
          </p>

          {delivery.projects && delivery.projects.length > 0 && (
            <ProjectLinks projects={delivery.projects} />
          )}
        </section>
      )}
    </section>
  );
}

export default Skills;
