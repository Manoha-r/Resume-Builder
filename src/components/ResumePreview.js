import React, { useMemo } from 'react';
import './ResumePreview.css';

/* ─── Color palettes ─── */
const COLOR_MAP = {
  violet: { primary: '#6d28d9', accent: '#7c3aed', light: '#ede9fe', dark: '#4c1d95', muted: '#8b5cf6' },
  blue:   { primary: '#1d4ed8', accent: '#2563eb', light: '#dbeafe', dark: '#1e3a8a', muted: '#3b82f6' },
  emerald:{ primary: '#047857', accent: '#059669', light: '#d1fae5', dark: '#064e3b', muted: '#10b981' },
  rose:   { primary: '#be123c', accent: '#e11d48', light: '#ffe4e6', dark: '#881337', muted: '#f43f5e' },
  amber:  { primary: '#b45309', accent: '#d97706', light: '#fef3c7', dark: '#78350f', muted: '#f59e0b' },
  slate:  { primary: '#334155', accent: '#475569', light: '#e2e8f0', dark: '#1e293b', muted: '#64748b' },
};

/* ─── Utility ─── */
function formatDesc(text) {
  if (!text) return null;
  return text.split('\n').filter(Boolean).map((line, i) => (
    <p key={i} style={{ margin: '1px 0', lineHeight: 1.55 }}>
      {line.startsWith('•') || line.startsWith('-') ? line : `• ${line}`}
    </p>
  ));
}

function EmptyState() {
  return (
    <div className="resume-empty">
      <div className="resume-empty-icon">📄</div>
      <h3>Your resume preview will appear here</h3>
      <p>Fill in your details on the left to see the magic happen in real time.</p>
    </div>
  );
}

/* ═══════════════════════════════════
   TEMPLATE: MODERN (two-column)
═══════════════════════════════════ */
function ModernTemplate({ data, colors }) {
  const { personalInfo: p, experience, education, skills, projects, certifications, languages } = data;
  const hasContent = p.fullName || experience.length || education.length;
  if (!hasContent) return <EmptyState />;

  const sideSkills = skills.filter(s => s.name);
  const sideLangs = languages.filter(l => l.name);
  const sideCerts = certifications.filter(c => c.name);

  return (
    <div id="resume-preview-content" className="resume-page modern-tpl" style={{ '--rc': colors.primary, '--ra': colors.accent, '--rl': colors.light, '--rd': colors.dark, '--rm': colors.muted }}>
      {/* Header */}
      <div className="modern-header">
        <div className="modern-name-block">
          {p.fullName && <h1 className="modern-name">{p.fullName}</h1>}
          {p.jobTitle && <p className="modern-title">{p.jobTitle}</p>}
        </div>
        <div className="modern-contacts">
          {p.email && <span>✉ {p.email}</span>}
          {p.phone && <span>📞 {p.phone}</span>}
          {p.location && <span>📍 {p.location}</span>}
          {p.linkedin && <span>🔗 {p.linkedin}</span>}
          {p.website && <span>🌐 {p.website}</span>}
        </div>
      </div>

      <div className="modern-body">
        {/* Left column */}
        <div className="modern-left">
          {sideSkills.length > 0 && (
            <div className="side-section">
              <h3 className="side-title">Skills</h3>
              {['', ...new Set(sideSkills.map(s => s.category))].filter((v, i, a) => a.indexOf(v) === i).map(cat => {
                const group = sideSkills.filter(s => s.category === cat);
                if (!group.length) return null;
                return (
                  <div key={cat || 'uncategorized'} style={{ marginBottom: 8 }}>
                    {cat && <p className="skill-cat">{cat}</p>}
                    {group.map(s => (
                      <div key={s.id} className="skill-row">
                        <span className="skill-name">{s.name}</span>
                        <span className="skill-level">{s.level}</span>
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          )}

          {sideLangs.length > 0 && (
            <div className="side-section">
              <h3 className="side-title">Languages</h3>
              {sideLangs.map(l => (
                <div key={l.id} className="skill-row">
                  <span className="skill-name">{l.name}</span>
                  <span className="skill-level">{l.level}</span>
                </div>
              ))}
            </div>
          )}

          {sideCerts.length > 0 && (
            <div className="side-section">
              <h3 className="side-title">Certifications</h3>
              {sideCerts.map(c => (
                <div key={c.id} style={{ marginBottom: 8 }}>
                  <p style={{ fontWeight: 600, fontSize: 11 }}>{c.name}</p>
                  {c.issuer && <p style={{ fontSize: 10, color: '#555' }}>{c.issuer}</p>}
                  {c.date && <p style={{ fontSize: 10, color: '#777' }}>{c.date}</p>}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right column */}
        <div className="modern-right">
          {p.summary && (
            <div className="main-section">
              <h2 className="main-section-title">Summary</h2>
              <p className="summary-text">{p.summary}</p>
            </div>
          )}

          {experience.filter(e => e.role || e.company).length > 0 && (
            <div className="main-section">
              <h2 className="main-section-title">Experience</h2>
              {experience.filter(e => e.role || e.company).map(exp => (
                <div key={exp.id} className="entry">
                  <div className="entry-top">
                    <div>
                      <p className="entry-role">{exp.role}</p>
                      <p className="entry-org">{exp.company}{exp.location && ` · ${exp.location}`}</p>
                    </div>
                    <p className="entry-date">{exp.startDate}{(exp.startDate || exp.endDate) && ' – '}{exp.current ? 'Present' : exp.endDate}</p>
                  </div>
                  {exp.description && <div className="entry-desc">{formatDesc(exp.description)}</div>}
                </div>
              ))}
            </div>
          )}

          {education.filter(e => e.degree || e.institution).length > 0 && (
            <div className="main-section">
              <h2 className="main-section-title">Education</h2>
              {education.filter(e => e.degree || e.institution).map(edu => (
                <div key={edu.id} className="entry">
                  <div className="entry-top">
                    <div>
                      <p className="entry-role">{edu.degree}{edu.field && ` in ${edu.field}`}</p>
                      <p className="entry-org">{edu.institution}{edu.location && ` · ${edu.location}`}</p>
                    </div>
                    <p className="entry-date">{edu.startDate}{(edu.startDate || edu.endDate) && ' – '}{edu.endDate}</p>
                  </div>
                  {edu.gpa && <p style={{ fontSize: 10.5, color: '#555', marginTop: 2 }}>GPA: {edu.gpa}</p>}
                  {edu.achievements && <div className="entry-desc" style={{ marginTop: 4 }}><p style={{ fontSize: 10.5 }}>{edu.achievements}</p></div>}
                </div>
              ))}
            </div>
          )}

          {projects.filter(p => p.name).length > 0 && (
            <div className="main-section">
              <h2 className="main-section-title">Projects</h2>
              {projects.filter(p => p.name).map(proj => (
                <div key={proj.id} className="entry">
                  <div className="entry-top">
                    <div>
                      <p className="entry-role">{proj.name}</p>
                      {proj.tech && <p className="entry-org">{proj.tech}</p>}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 2 }}>
                      {proj.link && <a href={proj.link} style={{ fontSize: 9.5, color: colors.accent }}>Live ↗</a>}
                      {proj.github && <a href={proj.github} style={{ fontSize: 9.5, color: colors.accent }}>GitHub ↗</a>}
                    </div>
                  </div>
                  {proj.description && <div className="entry-desc">{formatDesc(proj.description)}</div>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════
   TEMPLATE: CLASSIC (single column)
═══════════════════════════════════ */
function ClassicTemplate({ data, colors }) {
  const { personalInfo: p, experience, education, skills, projects, certifications, languages } = data;
  const hasContent = p.fullName || experience.length || education.length;
  if (!hasContent) return <EmptyState />;

  return (
    <div id="resume-preview-content" className="resume-page classic-tpl" style={{ '--rc': colors.primary, '--ra': colors.accent, '--rl': colors.light, '--rd': colors.dark, '--rm': colors.muted }}>
      <div className="classic-header">
        {p.fullName && <h1 className="classic-name">{p.fullName}</h1>}
        {p.jobTitle && <p className="classic-title">{p.jobTitle}</p>}
        <div className="classic-contacts">
          {[p.email, p.phone, p.location, p.linkedin, p.website].filter(Boolean).join('  |  ')}
        </div>
      </div>

      {p.summary && (
        <ClassicSection title="Professional Summary">
          <p className="summary-text">{p.summary}</p>
        </ClassicSection>
      )}

      {experience.filter(e => e.role || e.company).length > 0 && (
        <ClassicSection title="Work Experience">
          {experience.filter(e => e.role || e.company).map(exp => (
            <div key={exp.id} className="entry" style={{ marginBottom: 12 }}>
              <div className="entry-top">
                <div>
                  <p className="entry-role">{exp.role}</p>
                  <p className="entry-org">{exp.company}{exp.location && ` · ${exp.location}`}</p>
                </div>
                <p className="entry-date">{exp.startDate}{(exp.startDate || exp.endDate) && ' – '}{exp.current ? 'Present' : exp.endDate}</p>
              </div>
              {exp.description && <div className="entry-desc">{formatDesc(exp.description)}</div>}
            </div>
          ))}
        </ClassicSection>
      )}

      {education.filter(e => e.degree || e.institution).length > 0 && (
        <ClassicSection title="Education">
          {education.filter(e => e.degree || e.institution).map(edu => (
            <div key={edu.id} className="entry" style={{ marginBottom: 10 }}>
              <div className="entry-top">
                <div>
                  <p className="entry-role">{edu.degree}{edu.field && ` in ${edu.field}`}</p>
                  <p className="entry-org">{edu.institution}{edu.location && ` · ${edu.location}`}</p>
                </div>
                <p className="entry-date">{edu.startDate}{(edu.startDate || edu.endDate) && ' – '}{edu.endDate}</p>
              </div>
              {edu.gpa && <p style={{ fontSize: 10.5, color: '#555', marginTop: 2 }}>GPA: {edu.gpa}</p>}
            </div>
          ))}
        </ClassicSection>
      )}

      {skills.filter(s => s.name).length > 0 && (
        <ClassicSection title="Skills">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {skills.filter(s => s.name).map(s => (
              <span key={s.id} style={{ background: colors.light, color: colors.dark, fontSize: 10.5, padding: '2px 9px', borderRadius: 99, fontWeight: 600 }}>{s.name}</span>
            ))}
          </div>
        </ClassicSection>
      )}

      {projects.filter(p => p.name).length > 0 && (
        <ClassicSection title="Projects">
          {projects.filter(p => p.name).map(proj => (
            <div key={proj.id} className="entry" style={{ marginBottom: 10 }}>
              <div className="entry-top">
                <p className="entry-role">{proj.name}{proj.tech && ` · ${proj.tech}`}</p>
                <div style={{ display: 'flex', gap: 8 }}>
                  {proj.link && <a href={proj.link} style={{ fontSize: 9.5, color: colors.accent }}>Live ↗</a>}
                  {proj.github && <a href={proj.github} style={{ fontSize: 9.5, color: colors.accent }}>GitHub ↗</a>}
                </div>
              </div>
              {proj.description && <div className="entry-desc">{formatDesc(proj.description)}</div>}
            </div>
          ))}
        </ClassicSection>
      )}

      {certifications.filter(c => c.name).length > 0 && (
        <ClassicSection title="Certifications">
          {certifications.filter(c => c.name).map(c => (
            <div key={c.id} style={{ marginBottom: 6 }}>
              <span style={{ fontWeight: 600, fontSize: 11 }}>{c.name}</span>
              {c.issuer && <span style={{ fontSize: 10.5, color: '#555' }}> · {c.issuer}</span>}
              {c.date && <span style={{ fontSize: 10, color: '#777' }}> · {c.date}</span>}
            </div>
          ))}
        </ClassicSection>
      )}

      {languages.filter(l => l.name).length > 0 && (
        <ClassicSection title="Languages">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            {languages.filter(l => l.name).map(l => (
              <span key={l.id} style={{ fontSize: 11 }}><strong>{l.name}</strong> <span style={{ color: '#666' }}>({l.level})</span></span>
            ))}
          </div>
        </ClassicSection>
      )}
    </div>
  );
}

function ClassicSection({ title, children }) {
  return (
    <div className="classic-section">
      <h2 className="classic-section-title">{title}</h2>
      <div className="classic-section-body">{children}</div>
    </div>
  );
}

/* ═══════════════════════════════════
   TEMPLATE: MINIMAL
═══════════════════════════════════ */
function MinimalTemplate({ data, colors }) {
  const { personalInfo: p, experience, education, skills, projects, certifications, languages } = data;
  const hasContent = p.fullName || experience.length || education.length;
  if (!hasContent) return <EmptyState />;

  return (
    <div id="resume-preview-content" className="resume-page minimal-tpl" style={{ '--rc': colors.primary, '--ra': colors.accent, '--rl': colors.light, '--rd': colors.dark }}>
      <div className="minimal-header">
        {p.fullName && <h1 className="minimal-name">{p.fullName}</h1>}
        <div className="minimal-sub">
          {p.jobTitle && <span className="minimal-title">{p.jobTitle}</span>}
          {p.location && <span>{p.location}</span>}
        </div>
        <div className="minimal-contacts">
          {p.email && <a href={`mailto:${p.email}`}>{p.email}</a>}
          {p.phone && <span>{p.phone}</span>}
          {p.linkedin && <a href={`https://${p.linkedin}`}>{p.linkedin}</a>}
          {p.website && <a href={`https://${p.website}`}>{p.website}</a>}
        </div>
      </div>

      {p.summary && <p className="minimal-summary">{p.summary}</p>}

      {experience.filter(e => e.role || e.company).length > 0 && (
        <MinimalSection title="Experience">
          {experience.filter(e => e.role || e.company).map(exp => (
            <div key={exp.id} className="minimal-entry">
              <div className="minimal-entry-top">
                <div>
                  <span className="minimal-role">{exp.role}</span>
                  {exp.company && <span className="minimal-org"> at {exp.company}</span>}
                </div>
                <span className="minimal-date">{exp.startDate}{(exp.startDate || exp.endDate) && '–'}{exp.current ? 'Present' : exp.endDate}</span>
              </div>
              {exp.description && <div className="minimal-desc">{formatDesc(exp.description)}</div>}
            </div>
          ))}
        </MinimalSection>
      )}

      {education.filter(e => e.degree || e.institution).length > 0 && (
        <MinimalSection title="Education">
          {education.filter(e => e.degree || e.institution).map(edu => (
            <div key={edu.id} className="minimal-entry">
              <div className="minimal-entry-top">
                <div>
                  <span className="minimal-role">{edu.degree}{edu.field && ` — ${edu.field}`}</span>
                  {edu.institution && <span className="minimal-org">, {edu.institution}</span>}
                </div>
                <span className="minimal-date">{edu.startDate}{(edu.startDate || edu.endDate) && '–'}{edu.endDate}</span>
              </div>
              {edu.gpa && <p style={{ fontSize: 10, color: '#777', marginTop: 1 }}>GPA {edu.gpa}</p>}
            </div>
          ))}
        </MinimalSection>
      )}

      {skills.filter(s => s.name).length > 0 && (
        <MinimalSection title="Skills">
          <p style={{ fontSize: 11, lineHeight: 1.7, color: '#333' }}>
            {skills.filter(s => s.name).map(s => s.name).join(' · ')}
          </p>
        </MinimalSection>
      )}

      {projects.filter(p => p.name).length > 0 && (
        <MinimalSection title="Projects">
          {projects.filter(p => p.name).map(proj => (
            <div key={proj.id} className="minimal-entry">
              <div className="minimal-entry-top">
                <span className="minimal-role">{proj.name}{proj.tech && ` · ${proj.tech}`}</span>
                <div style={{ display: 'flex', gap: 8 }}>
                  {proj.link && <a href={proj.link} style={{ fontSize: 9.5, color: colors.accent }}>Live</a>}
                  {proj.github && <a href={proj.github} style={{ fontSize: 9.5, color: colors.accent }}>Code</a>}
                </div>
              </div>
              {proj.description && <div className="minimal-desc">{formatDesc(proj.description)}</div>}
            </div>
          ))}
        </MinimalSection>
      )}

      {certifications.filter(c => c.name).length > 0 && (
        <MinimalSection title="Certifications">
          {certifications.filter(c => c.name).map(c => (
            <p key={c.id} style={{ fontSize: 11, marginBottom: 3 }}>
              <strong>{c.name}</strong>{c.issuer && ` · ${c.issuer}`}{c.date && ` · ${c.date}`}
            </p>
          ))}
        </MinimalSection>
      )}

      {languages.filter(l => l.name).length > 0 && (
        <MinimalSection title="Languages">
          <p style={{ fontSize: 11, color: '#333' }}>
            {languages.filter(l => l.name).map(l => `${l.name} (${l.level})`).join(' · ')}
          </p>
        </MinimalSection>
      )}
    </div>
  );
}

function MinimalSection({ title, children }) {
  return (
    <div className="minimal-section">
      <h2 className="minimal-section-title">{title}</h2>
      {children}
    </div>
  );
}

/* ═══════════════════════════════════
   TEMPLATE: BOLD
═══════════════════════════════════ */
function BoldTemplate({ data, colors }) {
  const { personalInfo: p, experience, education, skills, projects, certifications, languages } = data;
  const hasContent = p.fullName || experience.length || education.length;
  if (!hasContent) return <EmptyState />;

  return (
    <div id="resume-preview-content" className="resume-page bold-tpl" style={{ '--rc': colors.primary, '--ra': colors.accent, '--rl': colors.light, '--rd': colors.dark, '--rm': colors.muted }}>
      <div className="bold-header">
        <div className="bold-left-strip" />
        <div className="bold-header-content">
          {p.fullName && <h1 className="bold-name">{p.fullName}</h1>}
          {p.jobTitle && <p className="bold-title">{p.jobTitle}</p>}
          <div className="bold-contacts">
            {p.email && <span>{p.email}</span>}
            {p.phone && <span>{p.phone}</span>}
            {p.location && <span>{p.location}</span>}
            {p.linkedin && <span>{p.linkedin}</span>}
            {p.website && <span>{p.website}</span>}
          </div>
        </div>
      </div>

      <div className="bold-body">
        {p.summary && (
          <div className="bold-section">
            <h2 className="bold-section-title"><span>Summary</span></h2>
            <p className="summary-text">{p.summary}</p>
          </div>
        )}

        {experience.filter(e => e.role || e.company).length > 0 && (
          <div className="bold-section">
            <h2 className="bold-section-title"><span>Experience</span></h2>
            {experience.filter(e => e.role || e.company).map(exp => (
              <div key={exp.id} className="entry" style={{ marginBottom: 14 }}>
                <div className="entry-top">
                  <div>
                    <p className="entry-role" style={{ fontSize: 12.5 }}>{exp.role}</p>
                    <p className="entry-org">{exp.company}{exp.location && ` · ${exp.location}`}</p>
                  </div>
                  <p className="entry-date">{exp.startDate}{(exp.startDate || exp.endDate) && ' – '}{exp.current ? 'Present' : exp.endDate}</p>
                </div>
                {exp.description && <div className="entry-desc">{formatDesc(exp.description)}</div>}
              </div>
            ))}
          </div>
        )}

        {education.filter(e => e.degree || e.institution).length > 0 && (
          <div className="bold-section">
            <h2 className="bold-section-title"><span>Education</span></h2>
            {education.filter(e => e.degree || e.institution).map(edu => (
              <div key={edu.id} className="entry" style={{ marginBottom: 10 }}>
                <div className="entry-top">
                  <div>
                    <p className="entry-role">{edu.degree}{edu.field && ` in ${edu.field}`}</p>
                    <p className="entry-org">{edu.institution}{edu.location && ` · ${edu.location}`}</p>
                  </div>
                  <p className="entry-date">{edu.startDate}{(edu.startDate || edu.endDate) && ' – '}{edu.endDate}</p>
                </div>
                {edu.gpa && <p style={{ fontSize: 10.5, color: '#444', marginTop: 2 }}>GPA: {edu.gpa}</p>}
              </div>
            ))}
          </div>
        )}

        <div className="bold-two-col">
          {skills.filter(s => s.name).length > 0 && (
            <div className="bold-section">
              <h2 className="bold-section-title"><span>Skills</span></h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                {skills.filter(s => s.name).map(s => (
                  <span key={s.id} style={{ background: colors.light, color: colors.dark, fontSize: 10, padding: '2px 8px', borderRadius: 4, fontWeight: 600 }}>{s.name}</span>
                ))}
              </div>
            </div>
          )}

          {projects.filter(p => p.name).length > 0 && (
            <div className="bold-section">
              <h2 className="bold-section-title"><span>Projects</span></h2>
              {projects.filter(p => p.name).map(proj => (
                <div key={proj.id} style={{ marginBottom: 10 }}>
                  <p className="entry-role" style={{ fontSize: 11.5 }}>{proj.name}</p>
                  {proj.tech && <p style={{ fontSize: 10, color: '#666' }}>{proj.tech}</p>}
                  {proj.description && <div className="entry-desc">{formatDesc(proj.description)}</div>}
                </div>
              ))}
            </div>
          )}
        </div>

        {certifications.filter(c => c.name).length > 0 && (
          <div className="bold-section">
            <h2 className="bold-section-title"><span>Certifications</span></h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {certifications.filter(c => c.name).map(c => (
                <div key={c.id} style={{ background: colors.light, padding: '4px 10px', borderRadius: 4 }}>
                  <p style={{ fontWeight: 700, fontSize: 10.5, color: colors.dark }}>{c.name}</p>
                  {c.issuer && <p style={{ fontSize: 9.5, color: colors.muted }}>{c.issuer} · {c.date}</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        {languages.filter(l => l.name).length > 0 && (
          <div className="bold-section">
            <h2 className="bold-section-title"><span>Languages</span></h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {languages.filter(l => l.name).map(l => (
                <span key={l.id} style={{ fontSize: 11 }}><strong>{l.name}</strong> · {l.level}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const FONT_MAP = {
  sans: "'Inter', sans-serif",
  outfit: "'Outfit', sans-serif",
  serif: "Georgia, 'Times New Roman', serif",
  lora: "'Lora', serif",
  merriweather: "'Merriweather', serif",
  mono: "'JetBrains Mono', monospace",
};

/* ─── Main export ─── */
export default function ResumePreview({ resumeData, template, colorScheme, fontStyle }) {
  const colors = useMemo(() => {
    if (colorScheme && colorScheme.startsWith('#')) {
      return {
        primary: colorScheme,
        accent: colorScheme,
        light: `${colorScheme}15`, // ~8% opacity
        dark: colorScheme,
        muted: colorScheme,
      };
    }
    return COLOR_MAP[colorScheme] || COLOR_MAP.violet;
  }, [colorScheme]);

  const fontFamily = useMemo(() => FONT_MAP[fontStyle] || FONT_MAP.serif, [fontStyle]);

  const Template = useMemo(() => {
    switch (template) {
      case 'classic': return ClassicTemplate;
      case 'minimal': return MinimalTemplate;
      case 'bold': return BoldTemplate;
      default: return ModernTemplate;
    }
  }, [template]);

  return (
    <div className="preview-wrapper" style={{ '--rf': fontFamily }}>
      <div className="preview-label">
        <span>📄 Live Preview</span>
        <span className="preview-scale-note">Scroll to see full resume</span>
      </div>
      <div className="preview-paper-shadow">
        <Template data={resumeData} colors={colors} />
      </div>
    </div>
  );
}
