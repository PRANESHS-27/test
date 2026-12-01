import { useState } from 'react';
import { activities, certifications } from '../../data/certifications';
import { homeLab, practicalLabs } from '../../data/labs';
import { profile } from '../../data/profile';
import { projects } from '../../data/projects';
import { useGameStore } from '../../store/useGameStore';

export function ResumeView({ isWebGLFallback = false }) {
  const returnToWorld = useGameStore((s) => s.returnToWorld);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="resume-shell">
      <header className="resume-topbar">
        <div className="resume-container resume-header-inner">
          <div className="resume-brand-group">
            <span className="hud-brand">{profile.handle}</span>
            <span className="resume-subtitle">Standard Engineering Resume View</span>
          </div>

          <nav className="resume-nav" aria-label="Resume sections">
            <a href="#r-about">About</a>
            <a href="#r-networking">Networking</a>
            <a href="#r-homelab">Linux Lab</a>
            <a href="#r-labs">SOC &amp; Labs</a>
            <a href="#r-projects">Projects</a>
            <a href="#r-certs">Certifications</a>
            <a href="#r-contact">Contact</a>
          </nav>

          {!isWebGLFallback && (
            <button type="button" className="btn btn-cyan btn-sm" onClick={returnToWorld}>
              Enter 3D World
            </button>
          )}
        </div>
      </header>

      <main className="resume-container resume-main">
        {isWebGLFallback && (
          <div className="fallback-banner" role="status">
            WebGL 3D context is unavailable in this browser environment. Displaying the complete
            accessible engineering portfolio view.
          </div>
        )}

        <section id="r-about" className="resume-chapter">
          <span className="chapter-tag">STAGE 01 · WELCOME PLAZA</span>
          <h1>{profile.name}</h1>
          <p className="chapter-sub">
            {profile.degree} · {profile.college} ({profile.duration}) · CGPA {profile.cgpa}
          </p>
          <p className="panel-lead">{profile.intro}</p>
          <ul className="chip-list mt-sm">
            {profile.interests.map((item) => (
              <li key={item} className="chip">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="r-networking" className="resume-chapter">
          <span className="chapter-tag">STAGE 02 · NETWORK CITY</span>
          <h2>Networking Knowledge &amp; Diagnostics</h2>
          <div className="resume-grid-2">
            {profile.networkingSkills.map((item) => (
              <article key={item.name} className="panel-box">
                <h3>{item.name}</h3>
                <p className="panel-text">{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="r-homelab" className="resume-chapter">
          <span className="chapter-tag">STAGE 03 · LINUX LAB</span>
          <div className="chapter-split-head">
            <h2>{homeLab.title}</h2>
            <a
              className="btn btn-outline-light btn-sm"
              href={homeLab.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub Lab Documentation
            </a>
          </div>
          <p className="panel-lead">{homeLab.objective}</p>

          <div className="resume-grid-2">
            <div className="panel-box">
              <h3>VirtualBox &amp; Kali Linux Specs</h3>
              <dl className="panel-dl">
                {homeLab.specs.map((spec) => (
                  <div key={spec.label}>
                    <dt>{spec.label}</dt>
                    <dd>{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="panel-box">
              <h3>Verified CLI Inspection Log</h3>
              <pre className="cli-output" tabIndex={0}>
                <code>{homeLab.cliLog.map((e) => `$ ${e.cmd}\n  ${e.out}`).join('\n\n')}</code>
              </pre>
            </div>
          </div>

          <div className="screenshot-grid mt-md">
            {homeLab.screenshots.map((shot) => (
              <figure key={shot.id} className="shot-thumb-card">
                <picture>
                  <source type="image/webp" srcSet={shot.webp} />
                  <img
                    src={shot.fallback}
                    alt={shot.title}
                    width={shot.width}
                    height={shot.height}
                    loading="lazy"
                  />
                </picture>
                <figcaption>{shot.title}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="r-labs" className="resume-chapter">
          <span className="chapter-tag">STAGE 04 · SECURITY CENTER</span>
          <h2>Practical Lab Roadmap &amp; Security Focus</h2>
          <div className="resume-grid-3">
            {practicalLabs.map((lab) => (
              <article key={lab.id} className="panel-box">
                <span
                  className={`status-badge ${
                    lab.status === 'In Progress' ? 'is-progress' : 'is-planned'
                  }`}
                >
                  {lab.status}
                </span>
                <h3 className="mt-sm">{lab.title}</h3>
                <p className="panel-text mt-sm">{lab.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="r-projects" className="resume-chapter">
          <span className="chapter-tag">STAGE 05 · PROJECT ISLAND</span>
          <h2>Independent Technical Projects</h2>
          <div className="resume-grid-2">
            {projects.map((proj) => (
              <article key={proj.id} className="panel-box">
                <span className="muted-mono">
                  {proj.category} · {proj.badge}
                </span>
                <h3 className="mt-sm">{proj.name}</h3>
                <p className="panel-text mt-sm">{proj.summary}</p>
                <ul className="chip-list mt-sm">
                  {proj.technologies.map((tech) => (
                    <li key={tech} className="chip">
                      {tech}
                    </li>
                  ))}
                </ul>
                <div className="mt-md">
                  <a
                    className="btn btn-cyan btn-sm"
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {proj.repoLabel}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="r-certs" className="resume-chapter">
          <span className="chapter-tag">STAGE 06 · ACHIEVEMENT HALL</span>
          <h2>Verified Certifications &amp; Activities</h2>
          <div className="resume-grid-3">
            {certifications.map((cert) => (
              <article key={cert.title} className="panel-box">
                <span className="status-badge is-completed">{cert.credentialStatus}</span>
                <h3 className="mt-sm">{cert.title}</h3>
                <p className="muted-mono">{cert.issuer}</p>
                <p className="panel-text mt-sm">{cert.details}</p>
              </article>
            ))}
            {activities.map((act) => (
              <article key={act.name} className="panel-box">
                <span className="status-badge is-progress">Technical Events</span>
                <h3 className="mt-sm">{act.name}</h3>
                <p className="muted-mono">{act.context}</p>
                <p className="panel-text mt-sm">{act.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="r-contact" className="resume-chapter">
          <span className="chapter-tag">STAGE 07 · EXIT TERMINAL</span>
          <h2>Contact &amp; Repositories</h2>
          <div className="panel-box">
            <p className="panel-text">
              <strong>Location:</strong> {profile.location}
            </p>
            <p className="panel-text mt-sm">
              <strong>Email:</strong>{' '}
              <a className="text-link" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </p>
            <div className="panel-footer-cta">
              <button type="button" className="btn btn-outline-light btn-sm" onClick={handleCopy}>
                Copy Email Address
              </button>
              <a
                className="btn btn-cyan btn-sm"
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ({profile.githubHandle})
              </a>
              <a
                className="btn btn-outline-light btn-sm"
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <span className="muted-mono" aria-live="polite">
                {copied ? 'Copied.' : ''}
              </span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
