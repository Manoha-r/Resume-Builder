import React, { useId } from 'react';
import './ResumeForm.css';

/* ─── Small shared components ─── */

function Field({ label, id, children, hint }) {
  return (
    <div className="field">
      <label className="field-label" htmlFor={id}>{label}</label>
      {hint && <p className="field-hint">{hint}</p>}
      {children}
    </div>
  );
}

function Input({ id, value, onChange, placeholder, type = 'text', ...rest }) {
  return (
    <input
      id={id}
      className="field-input"
      type={type}
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      autoComplete="off"
      {...rest}
    />
  );
}

function Textarea({ id, value, onChange, placeholder, rows = 3, ...rest }) {
  return (
    <textarea
      id={id}
      className="field-input field-textarea"
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      {...rest}
    />
  );
}

function AddBtn({ onClick, label }) {
  return (
    <button className="add-btn" onClick={onClick} type="button">
      + {label}
    </button>
  );
}

function RemoveBtn({ onClick }) {
  return (
    <button className="remove-btn" onClick={onClick} type="button" title="Remove">
      ✕
    </button>
  );
}

function SectionHeader({ icon, title, subtitle }) {
  return (
    <div className="section-header">
      <span className="section-icon">{icon}</span>
      <div>
        <h2 className="section-title">{title}</h2>
        {subtitle && <p className="section-subtitle">{subtitle}</p>}
      </div>
    </div>
  );
}

function Card({ children, className = '' }) {
  return <div className={`form-card ${className}`}>{children}</div>;
}

/* ─── Personal Info Section ─── */

function PersonalInfoSection({ data, onChange }) {
  const uid = useId();
  const set = key => val => onChange({ ...data, [key]: val });

  return (
    <div className="form-section" style={{ animation: 'fadeIn 0.25s ease' }}>
      <SectionHeader icon="👤" title="Personal Information" subtitle="The basics that appear at the top of your resume" />

      <div className="two-col">
        <Field label="Full Name *" id={`${uid}-name`}>
          <Input id={`${uid}-name`} value={data.fullName} onChange={set('fullName')} placeholder="Jane Doe" />
        </Field>
        <Field label="Job Title *" id={`${uid}-title`}>
          <Input id={`${uid}-title`} value={data.jobTitle} onChange={set('jobTitle')} placeholder="Senior Product Manager" />
        </Field>
        <Field label="Email *" id={`${uid}-email`}>
          <Input id={`${uid}-email`} type="email" value={data.email} onChange={set('email')} placeholder="jane@example.com" />
        </Field>
        <Field label="Phone" id={`${uid}-phone`}>
          <Input id={`${uid}-phone`} type="tel" value={data.phone} onChange={set('phone')} placeholder="+91 98765 43210" />
        </Field>
        <Field label="Location" id={`${uid}-loc`}>
          <Input id={`${uid}-loc`} value={data.location} onChange={set('location')} placeholder="Hyderabad, India" />
        </Field>
        <Field label="LinkedIn" id={`${uid}-li`}>
          <Input id={`${uid}-li`} value={data.linkedin} onChange={set('linkedin')} placeholder="linkedin.com/in/janedoe" />
        </Field>
        <Field label="Portfolio / Website" id={`${uid}-web`}>
          <Input id={`${uid}-web`} value={data.website} onChange={set('website')} placeholder="janedoe.dev" />
        </Field>
      </div>

      <Field label="Professional Summary" id={`${uid}-summary`} hint="2–4 sentences. Strong keywords help with ATS screening.">
        <Textarea
          id={`${uid}-summary`}
          value={data.summary}
          onChange={set('summary')}
          placeholder="Results-driven professional with X years of experience in…"
          rows={4}
        />
      </Field>
    </div>
  );
}

/* ─── Experience Section ─── */

function ExperienceSection({ data, onChange }) {
  const uid = useId();

  const addItem = () => onChange([...data, { id: Date.now(), role: '', company: '', location: '', startDate: '', endDate: '', current: false, description: '' }]);
  const removeItem = id => onChange(data.filter(e => e.id !== id));
  const updateItem = (id, key, val) => onChange(data.map(e => e.id === id ? { ...e, [key]: val } : e));

  return (
    <div className="form-section" style={{ animation: 'fadeIn 0.25s ease' }}>
      <SectionHeader icon="💼" title="Work Experience" subtitle="List most recent first. Quantify achievements." />
      {data.map((exp, idx) => (
        <Card key={exp.id}>
          <div className="card-top">
            <span className="card-index">{idx + 1}</span>
            <RemoveBtn onClick={() => removeItem(exp.id)} />
          </div>
          <div className="two-col">
            <Field label="Job Title *" id={`${uid}-r${exp.id}`}>
              <Input id={`${uid}-r${exp.id}`} value={exp.role} onChange={v => updateItem(exp.id, 'role', v)} placeholder="Software Engineer" />
            </Field>
            <Field label="Company *" id={`${uid}-c${exp.id}`}>
              <Input id={`${uid}-c${exp.id}`} value={exp.company} onChange={v => updateItem(exp.id, 'company', v)} placeholder="Acme Corp" />
            </Field>
            <Field label="Start Date" id={`${uid}-sd${exp.id}`}>
              <Input id={`${uid}-sd${exp.id}`} value={exp.startDate} onChange={v => updateItem(exp.id, 'startDate', v)} placeholder="Jan 2022" />
            </Field>
            <Field label="End Date" id={`${uid}-ed${exp.id}`}>
              <Input id={`${uid}-ed${exp.id}`} value={exp.current ? 'Present' : exp.endDate} onChange={v => updateItem(exp.id, 'endDate', v)} placeholder="Dec 2024" disabled={exp.current} />
            </Field>
            <Field label="Location" id={`${uid}-l${exp.id}`}>
              <Input id={`${uid}-l${exp.id}`} value={exp.location} onChange={v => updateItem(exp.id, 'location', v)} placeholder="Hyderabad / Remote" />
            </Field>
          </div>
          <div className="checkbox-row">
            <input type="checkbox" id={`${uid}-cur${exp.id}`} checked={exp.current} onChange={e => updateItem(exp.id, 'current', e.target.checked)} />
            <label htmlFor={`${uid}-cur${exp.id}`}>Currently working here</label>
          </div>
          <Field label="Description & Achievements" id={`${uid}-desc${exp.id}`} hint="Use bullet points. Start each with an action verb.">
            <Textarea
              id={`${uid}-desc${exp.id}`}
              value={exp.description}
              onChange={v => updateItem(exp.id, 'description', v)}
              placeholder="• Led a team of 5 engineers to deliver…&#10;• Reduced load time by 40% by…&#10;• Implemented CI/CD pipeline that…"
              rows={5}
            />
          </Field>
        </Card>
      ))}
      <AddBtn onClick={addItem} label="Add Experience" />
    </div>
  );
}

/* ─── Education Section ─── */

function EducationSection({ data, onChange }) {
  const uid = useId();
  const addItem = () => onChange([...data, { id: Date.now(), degree: '', field: '', institution: '', location: '', startDate: '', endDate: '', gpa: '', achievements: '' }]);
  const removeItem = id => onChange(data.filter(e => e.id !== id));
  const updateItem = (id, key, val) => onChange(data.map(e => e.id === id ? { ...e, [key]: val } : e));

  return (
    <div className="form-section" style={{ animation: 'fadeIn 0.25s ease' }}>
      <SectionHeader icon="🎓" title="Education" subtitle="List most recent first." />
      {data.map((edu, idx) => (
        <Card key={edu.id}>
          <div className="card-top">
            <span className="card-index">{idx + 1}</span>
            <RemoveBtn onClick={() => removeItem(edu.id)} />
          </div>
          <div className="two-col">
            <Field label="Degree *" id={`${uid}-d${edu.id}`}>
              <Input id={`${uid}-d${edu.id}`} value={edu.degree} onChange={v => updateItem(edu.id, 'degree', v)} placeholder="B.Tech / MBA / B.Sc" />
            </Field>
            <Field label="Field of Study" id={`${uid}-f${edu.id}`}>
              <Input id={`${uid}-f${edu.id}`} value={edu.field} onChange={v => updateItem(edu.id, 'field', v)} placeholder="Computer Science" />
            </Field>
            <Field label="Institution *" id={`${uid}-i${edu.id}`}>
              <Input id={`${uid}-i${edu.id}`} value={edu.institution} onChange={v => updateItem(edu.id, 'institution', v)} placeholder="IIT Hyderabad" />
            </Field>
            <Field label="Location" id={`${uid}-l${edu.id}`}>
              <Input id={`${uid}-l${edu.id}`} value={edu.location} onChange={v => updateItem(edu.id, 'location', v)} placeholder="Hyderabad, India" />
            </Field>
            <Field label="Start Year" id={`${uid}-sy${edu.id}`}>
              <Input id={`${uid}-sy${edu.id}`} value={edu.startDate} onChange={v => updateItem(edu.id, 'startDate', v)} placeholder="2018" />
            </Field>
            <Field label="End Year" id={`${uid}-ey${edu.id}`}>
              <Input id={`${uid}-ey${edu.id}`} value={edu.endDate} onChange={v => updateItem(edu.id, 'endDate', v)} placeholder="2022" />
            </Field>
            <Field label="GPA / Score" id={`${uid}-g${edu.id}`}>
              <Input id={`${uid}-g${edu.id}`} value={edu.gpa} onChange={v => updateItem(edu.id, 'gpa', v)} placeholder="8.5 / 10" />
            </Field>
          </div>
          <Field label="Achievements / Activities" id={`${uid}-ach${edu.id}`}>
            <Textarea id={`${uid}-ach${edu.id}`} value={edu.achievements} onChange={v => updateItem(edu.id, 'achievements', v)} placeholder="Dean's List, Hackathon winner…" rows={2} />
          </Field>
        </Card>
      ))}
      <AddBtn onClick={addItem} label="Add Education" />
    </div>
  );
}

/* ─── Skills Section ─── */

const SKILL_LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];

function SkillsSection({ data, onChange }) {
  const uid = useId();
  const addItem = () => onChange([...data, { id: Date.now(), name: '', level: 'Advanced', category: '' }]);
  const removeItem = id => onChange(data.filter(s => s.id !== id));
  const updateItem = (id, key, val) => onChange(data.map(s => s.id === id ? { ...s, [key]: val } : s));

  return (
    <div className="form-section" style={{ animation: 'fadeIn 0.25s ease' }}>
      <SectionHeader icon="🛠" title="Skills" subtitle="Group by category (e.g. Frontend, Backend, Tools)" />
      <div className="skills-grid">
        {data.map(skill => (
          <div key={skill.id} className="skill-item">
            <Input id={`${uid}-sn${skill.id}`} value={skill.name} onChange={v => updateItem(skill.id, 'name', v)} placeholder="React" />
            <select
              className="field-input field-select"
              value={skill.level}
              onChange={e => updateItem(skill.id, 'level', e.target.value)}
              title="Proficiency level"
            >
              {SKILL_LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
            </select>
            <Input id={`${uid}-sc${skill.id}`} value={skill.category} onChange={v => updateItem(skill.id, 'category', v)} placeholder="Category (optional)" />
            <RemoveBtn onClick={() => removeItem(skill.id)} />
          </div>
        ))}
      </div>
      <AddBtn onClick={addItem} label="Add Skill" />
    </div>
  );
}

/* ─── Projects Section ─── */

function ProjectsSection({ data, onChange }) {
  const uid = useId();
  const addItem = () => onChange([...data, { id: Date.now(), name: '', description: '', tech: '', link: '', github: '' }]);
  const removeItem = id => onChange(data.filter(p => p.id !== id));
  const updateItem = (id, key, val) => onChange(data.map(p => p.id === id ? { ...p, [key]: val } : p));

  return (
    <div className="form-section" style={{ animation: 'fadeIn 0.25s ease' }}>
      <SectionHeader icon="🚀" title="Projects" subtitle="Personal, freelance, or open-source work" />
      {data.map((project, idx) => (
        <Card key={project.id}>
          <div className="card-top">
            <span className="card-index">{idx + 1}</span>
            <RemoveBtn onClick={() => removeItem(project.id)} />
          </div>
          <div className="two-col">
            <Field label="Project Name *" id={`${uid}-pn${project.id}`}>
              <Input id={`${uid}-pn${project.id}`} value={project.name} onChange={v => updateItem(project.id, 'name', v)} placeholder="E-commerce Platform" />
            </Field>
            <Field label="Tech Stack" id={`${uid}-pt${project.id}`}>
              <Input id={`${uid}-pt${project.id}`} value={project.tech} onChange={v => updateItem(project.id, 'tech', v)} placeholder="React, Node.js, MongoDB" />
            </Field>
            <Field label="Live URL" id={`${uid}-pl${project.id}`}>
              <Input id={`${uid}-pl${project.id}`} value={project.link} onChange={v => updateItem(project.id, 'link', v)} placeholder="https://myproject.vercel.app" />
            </Field>
            <Field label="GitHub URL" id={`${uid}-pg${project.id}`}>
              <Input id={`${uid}-pg${project.id}`} value={project.github} onChange={v => updateItem(project.id, 'github', v)} placeholder="https://github.com/user/repo" />
            </Field>
          </div>
          <Field label="Description" id={`${uid}-pd${project.id}`}>
            <Textarea id={`${uid}-pd${project.id}`} value={project.description} onChange={v => updateItem(project.id, 'description', v)} placeholder="Built a full-stack e-commerce platform with real-time inventory…" rows={3} />
          </Field>
        </Card>
      ))}
      <AddBtn onClick={addItem} label="Add Project" />
    </div>
  );
}

/* ─── Certifications Section ─── */

function CertificationsSection({ data, onChange }) {
  const uid = useId();
  const addItem = () => onChange([...data, { id: Date.now(), name: '', issuer: '', date: '', url: '' }]);
  const removeItem = id => onChange(data.filter(c => c.id !== id));
  const updateItem = (id, key, val) => onChange(data.map(c => c.id === id ? { ...c, [key]: val } : c));

  return (
    <div className="form-section" style={{ animation: 'fadeIn 0.25s ease' }}>
      <SectionHeader icon="🏆" title="Certifications" subtitle="Include professional certifications and courses" />
      {data.map((cert, idx) => (
        <Card key={cert.id}>
          <div className="card-top">
            <span className="card-index">{idx + 1}</span>
            <RemoveBtn onClick={() => removeItem(cert.id)} />
          </div>
          <div className="two-col">
            <Field label="Certification Name *" id={`${uid}-cn${cert.id}`}>
              <Input id={`${uid}-cn${cert.id}`} value={cert.name} onChange={v => updateItem(cert.id, 'name', v)} placeholder="AWS Solutions Architect" />
            </Field>
            <Field label="Issuing Organization" id={`${uid}-ci${cert.id}`}>
              <Input id={`${uid}-ci${cert.id}`} value={cert.issuer} onChange={v => updateItem(cert.id, 'issuer', v)} placeholder="Amazon Web Services" />
            </Field>
            <Field label="Issue Date" id={`${uid}-cd${cert.id}`}>
              <Input id={`${uid}-cd${cert.id}`} value={cert.date} onChange={v => updateItem(cert.id, 'date', v)} placeholder="Mar 2024" />
            </Field>
            <Field label="Credential URL" id={`${uid}-cu${cert.id}`}>
              <Input id={`${uid}-cu${cert.id}`} value={cert.url} onChange={v => updateItem(cert.id, 'url', v)} placeholder="https://credly.com/…" />
            </Field>
          </div>
        </Card>
      ))}
      <AddBtn onClick={addItem} label="Add Certification" />
    </div>
  );
}

/* ─── Languages Section ─── */

const LANG_LEVELS = ['Elementary', 'Conversational', 'Professional', 'Native'];

function LanguagesSection({ data, onChange }) {
  const uid = useId();
  const addItem = () => onChange([...data, { id: Date.now(), name: '', level: 'Professional' }]);
  const removeItem = id => onChange(data.filter(l => l.id !== id));
  const updateItem = (id, key, val) => onChange(data.map(l => l.id === id ? { ...l, [key]: val } : l));

  return (
    <div className="form-section" style={{ animation: 'fadeIn 0.25s ease' }}>
      <SectionHeader icon="🌐" title="Languages" subtitle="Include spoken and written languages" />
      <div className="skills-grid">
        {data.map(lang => (
          <div key={lang.id} className="skill-item">
            <Input id={`${uid}-ln${lang.id}`} value={lang.name} onChange={v => updateItem(lang.id, 'name', v)} placeholder="English" />
            <select className="field-input field-select" value={lang.level} onChange={e => updateItem(lang.id, 'level', e.target.value)}>
              {LANG_LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
            </select>
            <RemoveBtn onClick={() => removeItem(lang.id)} />
          </div>
        ))}
      </div>
      <AddBtn onClick={addItem} label="Add Language" />
    </div>
  );
}

/* ─── Main ResumeForm ─── */

export default function ResumeForm({ resumeData, updateResumeData, activeSection, setActiveSection, showToast }) {
  const renderSection = () => {
    switch (activeSection) {
      case 'personalInfo':
        return <PersonalInfoSection data={resumeData.personalInfo} onChange={d => updateResumeData('personalInfo', d)} />;
      case 'experience':
        return <ExperienceSection data={resumeData.experience} onChange={d => updateResumeData('experience', d)} />;
      case 'education':
        return <EducationSection data={resumeData.education} onChange={d => updateResumeData('education', d)} />;
      case 'skills':
        return <SkillsSection data={resumeData.skills} onChange={d => updateResumeData('skills', d)} />;
      case 'projects':
        return <ProjectsSection data={resumeData.projects} onChange={d => updateResumeData('projects', d)} />;
      case 'certifications':
        return <CertificationsSection data={resumeData.certifications} onChange={d => updateResumeData('certifications', d)} />;
      case 'languages':
        return <LanguagesSection data={resumeData.languages} onChange={d => updateResumeData('languages', d)} />;
      default:
        return null;
    }
  };

  return (
    <div className="resume-form">
      {renderSection()}
    </div>
  );
}
