import { portfolioData, projects } from "@/data/portfolioData";

interface ProjectsProps {
  hidden?: boolean;
}

const STACK_ICON_MAP: Record<string, string> = {
  Docker: "i-docker",
  "AWS EC2": "i-aws",
  MongoDB: "i-mongodb",
  "MongoDB 8.0": "i-mongodb",
  Redis: "i-redis",
  "Redis 8.10": "i-redis",
  "Socket.IO": "i-websockets",
  "Node.js": "i-nodejs",
  "Linux VPS": "i-linux",
  Python: "i-python",
  React: "i-react",
  "Tailwind CSS": "i-tailwind",
};

const GITHUB_SLUG_RE = /^(?:github\.com\/)?([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)$/;

function GitHubIcon() {
  return (
    <svg
      className="project-repo-icon"
      viewBox="0 0 24 24"
      width="13"
      height="13"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

export function Projects({ hidden }: ProjectsProps) {
  return (
    <section className="page" id="projects" hidden={hidden}>
      <h2>{portfolioData.projects.heading}</h2>
      <p className="section-lead">{portfolioData.projects.lead}</p>
      <div className="grid">
        {projects.map((project, index) => {
          const repoMatch = project.repoOrStatus.match(GITHUB_SLUG_RE);
          const eyebrow = `${String(index + 1).padStart(2, "0")} / ${project.category}`;

          return (
            <article key={project.id} id={`project-${project.slug}`} className="tile">
              <h3 className="poster">
                <span>{project.title}</span>
              </h3>
              <div className="bc-row">
                <span className="eyebrow">{eyebrow}</span>
                <span className="badge">{project.role}</span>
              </div>
              <p>{project.summary}</p>
              {project.highlights.length > 0 && (
                <ul className="project-highlights">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {project.architectureNotes.length > 0 && (
                <details className="project-arch">
                  <summary className="project-arch-summary">Architecture notes</summary>
                  <ul className="project-highlights">
                    {project.architectureNotes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </details>
              )}
              {repoMatch ? (
                <a
                  className="project-repo-link"
                  href={`https://github.com/${repoMatch[1]}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GitHubIcon />
                  <span>{repoMatch[1]}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              ) : (
                <span className="project-status">{project.repoOrStatus}</span>
              )}
              {project.stack.length > 0 && (
                <div className="stack-list">
                  {project.stack.map((tech) => {
                    const iconId = STACK_ICON_MAP[tech];
                    return (
                      <span key={tech} className="stack-pill">
                        {iconId && (
                          <svg className="tech-icon">
                            <use href={`#${iconId}`} />
                          </svg>
                        )}
                        {tech}
                      </span>
                    );
                  })}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
