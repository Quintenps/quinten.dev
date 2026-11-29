import { useEffect, useState, type ReactNode } from "react";
import { ThemeToggle } from "./components/ThemeToggle";

function SectionDetails({
  id,
  title,
  summary,
  children,
}: {
  id: string;
  title: string;
  summary: ReactNode;
  children: ReactNode;
}) {
  const hash = `#${id}`;
  const detailsId = `${id}-details`;
  const [expanded, setExpanded] = useState(() => window.location.hash === hash);

  useEffect(() => {
    if (window.location.hash === hash) {
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    }

    function handleHashChange(event: HashChangeEvent) {
      const oldHash = new URL(event.oldURL).hash;
      const newHash = new URL(event.newURL).hash;
      if (newHash === hash) {
        setExpanded(true);
      } else if (oldHash === hash) {
        setExpanded(false);
      }
    }

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, [hash, id]);

  function toggleExpanded() {
    const nextExpanded = !expanded;
    setExpanded(nextExpanded);

    if (nextExpanded && window.location.hash !== hash) {
      window.history.pushState(null, "", hash);
    } else if (!nextExpanded && window.location.hash === hash) {
      window.history.pushState(null, "", window.location.pathname + window.location.search);
    }
  }

  return (
    <>
      {!expanded && <p className="section-summary">{summary}</p>}
      <div id={detailsId} className="section-reveal" data-open={expanded} aria-hidden={!expanded} inert={!expanded}>
        <div className="section-reveal-content">
          {children}
        </div>
      </div>
      <button
        className="section-toggle"
        type="button"
        aria-expanded={expanded}
        aria-controls={detailsId}
        aria-label={`${expanded ? "Read less" : "Read more"} about ${title}`}
        onClick={toggleExpanded}
      >
        {expanded ? "Read less" : "Read more"}
        <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
          <path d={expanded ? "m4 10 4-4 4 4" : "m4 6 4 4 4-4"} />
        </svg>
      </button>
    </>
  );
}

export default function Home() {
  const clients = [
    { name: "ASML", year: "2024 - 2026", logo: "clients/asml.jpeg", description: "As a platform engineer, I automated software integration and qualification and supported teams with deployments and cluster issues. I worked with Bamboo, Kubernetes, DC/OS and JFrog Artifactory, including a migration from Sonatype Nexus." },
    { name: "OnlyOnce", year: "2024 - 2025", logo: "clients/onlyonce.png", description: "As a co-founder, I developed microservices for a secure data-sharing startup and managed its AWS environment. I used .NET, Docker and GitHub Actions to build and deploy applications." },
    { name: "BKR", year: "2022 - 2023", logo: "clients/bkr.webp", description: "As a software developer, I helped bring projects to production and worked on the KYC service gateway. I implemented access controls, reduced technical debt and worked with CI/CD pipelines." },
    { name: "RoyalFloraHolland", year: "2020 - 2022", logo: "clients/royalfloraholland.jpeg", description: "As a software developer, I helped develop an event-driven logistics application. I implemented AWS infrastructure using AWS CDK in .NET." },
  ];

  const certifications = [
    "Professional Scrum Master I",
    "Microsoft Certified: Azure Developer Associate",
    "AWS Cloud Practitioner",
    "Github Foundations",
  ];

  const tools = [
    { category: "Cloud", items: ["CloudFlare", "AWS", "Azure", "DigitalOcean"] },
    { category: "Serverless", items: ["AWS Lambda", "Azure Functions", "Cloudflare Workers"] },
    { category: "CI/CD", items: ["Bamboo", "GitHub Actions", "Bitbucket", "GitLab CI", "Azure DevOps"] },
    { category: "Containers", items: ["Docker", "Kubernetes", "Traefik"] },
    { category: "IaC", items: ["Terraform", "CloudFormation", "GitOps"] },
    { category: "Languages", items: ["Python", "Bash", ".NET", "Java", "Go", "TypeScript"] },
    { category: "Frameworks", items: ["React", "Angular", "Next.js"] },
    { category: "Workflow", items: ["Jira", "Scrum", "Agile", "Kanban"] },
    { category: "Version Control", items: ["Git", "GitHub", "Bitbucket"] },
  ];

  return (
    <div className="site-shell">
      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-heading">
            <h1 id="hero-title">Quinten Peels</h1>
            <ThemeToggle />
          </div>
          <p className="hero-description">
            Platform engineer with a background in software development. I like{" "}
            <em>automating infrastructure</em> and making life easier for developers.
          </p>
          <div className="social-links">
            <a href="https://linkedin.com/in/quintenpeels" target="_blank" rel="noopener noreferrer">
              LinkedIn
              <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                <path d="M6 3H3v10h10v-3M8 3h5v5M13 3 7 9" />
              </svg>
            </a>
            <a href="https://github.com/quintenps" target="_blank" rel="noopener noreferrer">
              GitHub
              <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                <path d="M6 3H3v10h10v-3M8 3h5v5M13 3 7 9" />
              </svg>
            </a>
          </div>
        </section>

        <section className="content-section" id="about">
          <h2>
            <svg className="section-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21a8 8 0 0 1 16 0" />
            </svg>
            About
          </h2>
          <SectionDetails
            id="about"
            title="About"
            summary={<>Platform engineer and former software developer, focused on the <em>end-to-end</em> software lifecycle and helping teams deliver better software.</>}
          >
            <div className="about-copy">
              <p>
                I started my career as a software developer, but I was also responsible for deploying, monitoring and maintaining the software I built. That gave me an <em>end-to-end understanding</em> of the software lifecycle, from writing the first lines of code to running it in production.
              </p>
              <p>
                I&apos;ve also experienced the entrepreneurial side of software development, having co-founded and helped run a software startup. It taught me to look beyond the code and understand <em>the bigger picture</em>: building products, making technical decisions and delivering value.
              </p>
              <p>
                Today, I work in platform teams, helping developers build, deliver and run better software. We simplify deployments, build observability into applications and help teams meet standards for quality, security and reliability.
              </p>
              <p>
                Outside of work, I&apos;m usually checking out new tech on Hacker News, gaming, cooking (or more accurately, eating), powerlifting, or enjoying a drive (or cleaning!) in my Seat Leon.
              </p>
            </div>
          </SectionDetails>
        </section>

        <section className="content-section" id="work">
          <h2>
            <svg className="section-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <rect x="3" y="7" width="18" height="14" rx="2" />
              <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" />
            </svg>
            Experience
          </h2>
          <SectionDetails
            id="work"
            title="Experience"
            summary={<>Currently at <strong>NS</strong> (2026 - now), with previous experience at ASML, OnlyOnce, BKR and RoyalFloraHolland.</>}
          >
            <div className="experience-list">
              <div className="experience-item">
                <img src={`${import.meta.env.BASE_URL}clients/ns.jpg`} alt="NS logo" width={24} height={24} />
                <div className="experience-heading">
                  <h3>NS</h3>
                  <span className="current">current</span>
                </div>
                <span className="experience-year">2026 - now</span>
                <p className="experience-description">As a platform engineer, I support development teams. I work with Azure DevOps, Azure Pipelines, SonarQube, Nexus and Terraform.</p>
              </div>
              {clients.map((client) => (
                <div className="experience-item" key={client.name}>
                  <img src={`${import.meta.env.BASE_URL}${client.logo}`} alt={`${client.name} logo`} width={24} height={24} />
                  <div className="experience-heading">
                    <h3>{client.name}</h3>
                    {client.year.includes("Present") && <span className="current">current</span>}
                  </div>
                  <span className="experience-year">{client.year}</span>
                  <p className="experience-description">{client.description}</p>
                </div>
              ))}
            </div>
          </SectionDetails>
        </section>

        <section className="content-section" id="certifications">
          <h2>
            <svg className="section-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <circle cx="12" cy="8" r="5" />
              <path d="m8.5 12-1 9 4.5-3 4.5 3-1-9" />
            </svg>
            Certifications
          </h2>
          <SectionDetails
            id="certifications"
            title="Certifications"
            summary={<>Certified in Scrum, Microsoft Azure, AWS and GitHub.</>}
          >
            <ul className="certification-list">
              {certifications.map((certification) => (
                <li className="certification-name" key={certification}>
                  {certification}
                </li>
              ))}
            </ul>
          </SectionDetails>
        </section>

        <section className="content-section" id="tools">
          <h2>
            <svg className="section-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <rect x="3" y="4" width="18" height="16" rx="2" />
              <path d="m7 9 3 3-3 3M12 15h5" />
            </svg>
            Tools &amp; Technologies
          </h2>
          <SectionDetails
            id="tools"
            title="Tools & Technologies"
            summary={<>Cloud, infrastructure automation and development with AWS, Azure, Terraform, Kubernetes, Python and more.</>}
          >
            <div className="tools-grid">
              {tools.map((tool) => (
                <div className="tool-card" key={tool.category}>
                  <h3>{tool.category}</h3>
                  <ul>
                    {tool.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </SectionDetails>
        </section>
      </main>
      <footer className="site-footer">
        <span>Based in the Netherlands 🇳🇱</span>
        <span className="deploy-pipeline" role="img" aria-label="From idea to build to ship">
          <span className="deploy-stage" aria-hidden="true"><span className="deploy-node" />idea</span>
          <span className="deploy-connector" aria-hidden="true" />
          <span className="deploy-stage" aria-hidden="true"><span className="deploy-node" />build</span>
          <span className="deploy-connector deploy-connector-delayed" aria-hidden="true" />
          <span className="deploy-stage" aria-hidden="true"><span className="deploy-node" />ship</span>
        </span>
      </footer>
    </div>
  );
}
