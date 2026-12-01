import { useEffect, useId, useRef, useState } from 'react';
import { activities, certifications } from '../../data/certifications';
import { homeLab, practicalLabs } from '../../data/labs';
import { profile } from '../../data/profile';
import { projects } from '../../data/projects';
import { WORLD_ZONES } from '../../data/worldConfig';
import { useGameStore } from '../../store/useGameStore';

export function InformationPanel() {
  const dialogRef = useRef(null);
  const titleId = useId();
  const activePanel = useGameStore((s) => s.activePanel);
  const closePanel = useGameStore((s) => s.closePanel);
  const discoveredZones = useGameStore((s) => s.discoveredZones);
  const teleportToZone = useGameStore((s) => s.teleportToZone);
  const openResumeView = useGameStore((s) => s.openResumeView);

  const [selectedScreenshot, setSelectedScreenshot] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState(projects[0].id);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activePanel && !dialog.open) {
      if (activePanel.projectId) {
        setSelectedProjectId(activePanel.projectId);
      }
      setSelectedScreenshot(null);
      dialog.showModal();
    } else if (!activePanel && dialog.open) {
      dialog.close();
    }
  }, [activePanel]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (event) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    const handlePointerDown = (e) => {
      pressedOutside = isOutside(e);
    };

    const handlePointerUp = (e) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, []);

  const handleClose = () => {
    const dialog = dialogRef.current;
    if (dialog) dialog.returnValue = '';
    setSelectedScreenshot(null);
    closePanel();
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  const getTitle = () => {
    if (!activePanel) return '';
    switch (activePanel.type) {
      case 'welcome':
        return '01 · Welcome Plaza — About Pranesh S';
      case 'network':
        return '02 · Network City — Networking Fundamentals';
      case 'linux':
        return '03 · Linux Lab — VirtualBox & Kali Linux';
      case 'security':
        return '04 · Security Center — SOC & Practical Lab Roadmap';
      case 'projects':
      case 'project-single':
        return '05 · Project Island — Engineering Case Studies';
      case 'achievements':
        return '06 · Achievement Hall — Certifications & Coursework';
      case 'contact':
        return '07 · Exit Terminal — Connect & Portfolio Links';
      default:
        return 'Location Details';
    }
  };

  const activeProject =
    projects.find((p) => p.id === (activePanel?.projectId || selectedProjectId)) || projects[0];

  return (
    <dialog
      ref={dialogRef}
      className="world-dialog"
      closedby="any"
      aria-labelledby={titleId}
      onClose={handleClose}
    >
      {activePanel && (
        <>
          <header className="world-dialog-header">
            <div>
              <h1 id={titleId} className="world-dialog-title">
                {getTitle()}
              </h1>
            </div>
            <div className="dialog-header-actions">
              <button type="button" className="hud-btn" onClick={openResumeView}>
                Full Resume View
              </button>
              <button
                type="button"
                className="btn btn-cyan btn-sm"
                onClick={() => dialogRef.current?.close()}
                autoFocus
              >
                Close (Esc)
              </button>
            </div>
          </header>

          <div className="world-dialog-body">
            {activePanel.type === 'welcome' && (
              <>
                <p className="panel-lead">{profile.intro}</p>
                <div className="panel-grid-2">
                  <div className="panel-box">
                    <h2>Academic Profile</h2>
                    <dl className="panel-dl">
                      <div>
                        <dt>Degree</dt>
                        <dd>{profile.degree}</dd>
                      </div>
                      <div>
                        <dt>College</dt>
                        <dd>{profile.college}</dd>
                      </div>
                      <div>
                        <dt>Timeline</dt>
                        <dd>
                          {profile.duration} · CGPA {profile.cgpa}
                        </dd>
                      </div>
                      <div>
                        <dt>Location</dt>
                        <dd>{profile.location}</dd>
                      </div>
                    </dl>
                  </div>

                  <div className="panel-box">
                    <h2>Target Domains</h2>
                    <ul className="chip-list">
                      {profile.interests.map((item) => (
                        <li key={item} className="chip">
                          {item}
                        </li>
                      ))}
                    </ul>
                    <h2 className="mt-md">Programming Stack</h2>
                    <ul className="chip-list">
                      {profile.programmingStack.map((item) => (
                        <li key={item} className="chip">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </>
            )}

            {activePanel.type === 'network' && (
              <>
                <p className="panel-lead">
                  Core computer networking topics practiced through Kali Linux CLI checks inside an
                  isolated VirtualBox NAT environment alongside the NetPulse diagnostic benchmark.
                </p>
                <div className="panel-grid-2">
                  {profile.networkingSkills.map((item) => (
                    <div key={item.name} className="panel-box">
                      <h2>{item.name}</h2>
                      <p className="panel-text">{item.detail}</p>
                    </div>
                  ))}
                </div>
                <div className="panel-footer-cta">
                  <button
                    type="button"
                    className="btn btn-cyan btn-sm"
                    onClick={() => teleportToZone('linux-lab')}
                  >
                    Travel to 03 · Linux Lab
                  </button>
                  <a
                    className="btn btn-outline-light btn-sm"
                    href="https://github.com/PRANESHS-27/NetPulse"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View NetPulse Repo
                  </a>
                </div>
              </>
            )}

            {activePanel.type === 'linux' && (
              <>
                <p className="panel-lead">{homeLab.overview}</p>
                <div className="panel-box">
                  <h2>Objective</h2>
                  <p className="panel-text">{homeLab.objective}</p>
                </div>

                <div className="panel-grid-2">
                  <div className="panel-box">
                    <h2>VirtualBox &amp; Kali Environment</h2>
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
                    <h2>Verified CLI Log</h2>
                    <pre className="cli-output" tabIndex={0}>
                      <code>
                        {homeLab.cliLog.map((e) => `$ ${e.cmd}\n  ${e.out}`).join('\n\n')}
                      </code>
                    </pre>
                  </div>
                </div>

                <div>
                  <h2 className="section-label">Actual Kali Linux Screenshots</h2>
                  {selectedScreenshot ? (
                    <figure className="screenshot-zoom-box">
                      <button
                        type="button"
                        className="hud-btn"
                        onClick={() => setSelectedScreenshot(null)}
                      >
                        Back to Gallery
                      </button>
                      <picture>
                        <source type="image/webp" srcSet={selectedScreenshot.webp} />
                        <img
                          src={selectedScreenshot.fallback}
                          alt={selectedScreenshot.title}
                          width={selectedScreenshot.width}
                          height={selectedScreenshot.height}
                        />
                      </picture>
                      <figcaption>
                        <strong>{selectedScreenshot.title}:</strong> {selectedScreenshot.caption}
                      </figcaption>
                    </figure>
                  ) : (
                    <div className="screenshot-grid">
                      {homeLab.screenshots.map((shot) => (
                        <figure key={shot.id} className="shot-thumb-card">
                          <button
                            type="button"
                            className="shot-thumb-btn"
                            onClick={() => setSelectedScreenshot(shot)}
                            aria-label={`Zoom screenshot: ${shot.title}`}
                          >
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
                          </button>
                          <figcaption>{shot.title}</figcaption>
                        </figure>
                      ))}
                    </div>
                  )}
                </div>

                <div className="panel-footer-cta">
                  <a
                    className="btn btn-cyan btn-sm"
                    href={homeLab.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open GitHub Home Lab Documentation
                  </a>
                </div>
              </>
            )}

            {activePanel.type === 'security' && (
              <>
                <p className="panel-lead">
                  Current security concepts, vulnerability engineering experience, and genuine
                  practical lab roadmap (status-tracked cleanly from Planned to In Progress and
                  Completed).
                </p>

                <div className="panel-box">
                  <h2>Security &amp; SOC Pillars Studied</h2>
                  <ul className="chip-list">
                    {profile.securityFocus.map((item) => (
                      <li key={item} className="chip">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <h2 className="section-label">Practical Lab Roadmap</h2>
                <div className="lab-cards-stack">
                  {practicalLabs.map((lab) => (
                    <article key={lab.id} className="panel-box">
                      <div className="lab-card-top">
                        <span
                          className={`status-badge ${
                            lab.status === 'In Progress' ? 'is-progress' : 'is-planned'
                          }`}
                        >
                          {lab.status}
                        </span>
                        <span className="muted-mono">{lab.category}</span>
                      </div>
                      <h3>{lab.title}</h3>
                      <p className="panel-text">{lab.description}</p>
                      <ul className="chip-list mt-sm">
                        {lab.tools.map((tool) => (
                          <li key={tool} className="chip">
                            {tool}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-sm">
                        <a
                          className="text-link"
                          href={lab.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          GitHub Lab Documentation
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </>
            )}

            {(activePanel.type === 'projects' || activePanel.type === 'project-single') && (
              <>
                <div className="project-selector" role="tablist" aria-label="Select project">
                  {projects.map((proj) => {
                    const isSel = proj.id === activeProject.id;
                    return (
                      <button
                        key={proj.id}
                        type="button"
                        role="tab"
                        aria-selected={isSel}
                        className={`project-tab ${isSel ? 'is-selected' : ''}`}
                        onClick={() => {
                          setSelectedProjectId(proj.id);
                          if (activePanel.projectId) {
                            activePanel.projectId = proj.id;
                          }
                        }}
                      >
                        {proj.shortName}
                      </button>
                    );
                  })}
                </div>

                <article className="panel-box">
                  <span className="muted-mono">
                    {activeProject.category} · {activeProject.badge}
                  </span>
                  <h2 className="case-title">{activeProject.name}</h2>
                  <p className="panel-lead">{activeProject.summary}</p>

                  <div className="case-section">
                    <h3>Problem Statement</h3>
                    <p className="panel-text">{activeProject.problem}</p>
                  </div>

                  <div className="case-section">
                    <h3>Architecture &amp; Implementation</h3>
                    <ul className="case-bullets">
                      {activeProject.implementation.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="case-section">
                    <h3>Verified Results</h3>
                    <ul className="case-bullets">
                      {activeProject.results.map((res) => (
                        <li key={res}>{res}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="case-section">
                    <h3>Technologies</h3>
                    <ul className="chip-list">
                      {activeProject.technologies.map((tech) => (
                        <li key={tech} className="chip">
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="panel-footer-cta">
                    <a
                      className="btn btn-cyan btn-sm"
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open Repository ({activeProject.repoLabel})
                    </a>
                  </div>
                </article>
              </>
            )}

            {activePanel.type === 'achievements' && (
              <>
                <div className="panel-grid-2">
                  {certifications.map((cert) => (
                    <article key={cert.title} className="panel-box">
                      <span className="status-badge is-completed">{cert.credentialStatus}</span>
                      <h2 className="mt-sm">{cert.title}</h2>
                      <p className="muted-mono">{cert.issuer}</p>
                      <p className="panel-text mt-sm">{cert.details}</p>
                      <p className="panel-note mt-sm">{cert.verificationNote}</p>
                    </article>
                  ))}
                </div>

                <div className="panel-box">
                  <h2>Core Undergraduate Coursework</h2>
                  <ul className="chip-list mt-sm">
                    {profile.coursework.map((course) => (
                      <li key={course} className="chip">
                        {course}
                      </li>
                    ))}
                  </ul>
                </div>

                {activities.map((act) => (
                  <article key={act.name} className="panel-box">
                    <span className="status-badge is-progress">Technical Events</span>
                    <h2 className="mt-sm">{act.name}</h2>
                    <p className="muted-mono">{act.context}</p>
                    <p className="panel-text mt-sm">{act.description}</p>
                  </article>
                ))}
              </>
            )}

            {activePanel.type === 'contact' && (
              <>
                <p className="panel-lead">
                  World Exploration Progress: {discoveredZones.length} of {WORLD_ZONES.length}{' '}
                  locations visited. Open to Network Engineering, Network Security, Cybersecurity,
                  and SOC internships.
                </p>

                <div className="panel-grid-2">
                  <div className="panel-box">
                    <h2>Direct Contact</h2>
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
                      <button
                        type="button"
                        className="btn btn-outline-light btn-sm"
                        onClick={handleCopyEmail}
                      >
                        Copy Email Address
                      </button>
                      <span className="muted-mono" aria-live="polite">
                        {copiedEmail ? 'Copied to clipboard.' : ''}
                      </span>
                    </div>
                  </div>

                  <div className="panel-box">
                    <h2>Profiles &amp; Repositories</h2>
                    <div className="contact-links-col">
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
                        href={profile.portfolioRepoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Portfolio Lab Repository
                      </a>
                      <a
                        className="btn btn-outline-light btn-sm"
                        href={profile.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        LinkedIn Profile
                      </a>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </>
      )}
    </dialog>
  );
}
