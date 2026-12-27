import { portfolioData } from "@/data/portfolioData";

interface AiLabProps {
  hidden?: boolean;
}

export function AiLab({ hidden }: AiLabProps) {
  const { aiLab } = portfolioData;

  return (
    <section className="page" id="labs" hidden={hidden}>
      <h2>{aiLab.heading}</h2>
      <p className="section-lead">{aiLab.lead}</p>
      <div className="grid" style={{ gridTemplateColumns: "1fr", gap: "20px" }}>
        {aiLab.items.map((item) => (
          <article
            key={item.title}
            className="tile"
            style={{ padding: "24px", gap: "16px" }}
          >
            <div className="bc-row">
              <span className="eyebrow">{item.eyebrow}</span>
              <span className="badge">{item.badge}</span>
            </div>
            <h3 style={{ margin: 0 }}>{item.title}</h3>
            <p>{item.description}</p>
            <div className="stack-list">
              {item.stack.map((tech) => (
                <span key={tech.label} className="stack-pill">
                  {tech.iconId && (
                    <svg className="tech-icon">
                      <use href={`#${tech.iconId}`} />
                    </svg>
                  )}
                  {tech.label}
                </span>
              ))}
            </div>
            {item.link && (
              <div>
                <a
                  className="bc-action"
                  href={item.link.href}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  {item.link.label}
                </a>
              </div>
            )}
            {item.note && (
              <p
                className="bc-meta"
                style={{ margin: 0, opacity: 0.75, fontWeight: 500 }}
              >
                {item.note}
              </p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
