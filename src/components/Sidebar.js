import React from 'react';

const NAV_ITEMS = [
  { id: 'personalInfo', label: 'Personal Info', icon: '👤' },
  { id: 'experience', label: 'Experience', icon: '💼' },
  { id: 'education', label: 'Education', icon: '🎓' },
  { id: 'skills', label: 'Skills', icon: '🛠' },
  { id: 'projects', label: 'Projects', icon: '🚀' },
  { id: 'certifications', label: 'Certifications', icon: '🏆' },
  { id: 'languages', label: 'Languages', icon: '🌐' },
];

const TEMPLATES = [
  { id: 'modern', label: 'Modern' },
  { id: 'classic', label: 'Classic' },
  { id: 'minimal', label: 'Minimal' },
  { id: 'bold', label: 'Bold' },
];

const COLOR_SCHEMES = [
  { id: 'violet', hex: '#7c6af7', label: 'Violet' },
  { id: 'blue', hex: '#3b82f6', label: 'Blue' },
  { id: 'emerald', hex: '#10b981', label: 'Emerald' },
  { id: 'rose', hex: '#f43f5e', label: 'Rose' },
  { id: 'amber', hex: '#f59e0b', label: 'Amber' },
  { id: 'slate', hex: '#64748b', label: 'Slate' },
];

function completionCount(resumeData) {
  const counts = {};
  NAV_ITEMS.forEach(({ id }) => {
    const val = resumeData[id];
    if (id === 'personalInfo') {
      const fields = Object.values(val || {}).filter(Boolean);
      counts[id] = fields.length > 0;
    } else {
      counts[id] = Array.isArray(val) && val.length > 0;
    }
  });
  return counts;
}

const FONT_SCHEMES = [
  { id: 'sans', label: 'Inter' },
  { id: 'outfit', label: 'Outfit' },
  { id: 'serif', label: 'Georgia' },
  { id: 'lora', label: 'Lora' },
  { id: 'merriweather', label: 'Merriweather' },
  { id: 'mono', label: 'Mono' },
];

export default function Sidebar({ activeSection, setActiveSection, activeTemplate, setActiveTemplate, activeColor, setActiveColor, activeFont, setActiveFont, resumeData }) {
  const done = completionCount(resumeData);

  return (
    <nav className="sidebar">
      <p className="sidebar-section-title">Sections</p>
      {NAV_ITEMS.map(item => (
        <button
          key={item.id}
          className={`sidebar-nav-item ${activeSection === item.id ? 'active' : ''}`}
          onClick={() => setActiveSection(item.id)}
          title={item.label}
        >
          <span className="item-icon">{item.icon}</span>
          <span>{item.label}</span>
          {done[item.id] && <span style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--emerald)' }}>✓</span>}
        </button>
      ))}

      <div className="sidebar-divider" />

      <div className="sidebar-template-section">
        <p className="sidebar-section-title" style={{ padding: '0 4px 6px' }}>Template</p>
        <div className="template-grid">
          {TEMPLATES.map(t => (
            <button
              key={t.id}
              className={`template-btn ${activeTemplate === t.id ? 'active' : ''}`}
              onClick={() => setActiveTemplate(t.id)}
              title={t.label}
            >
              <div className="tpl-bar" />
              <div className="tpl-line" />
              <div className="tpl-line short" />
              <div className="tpl-line" />
              <div className="tpl-line short" />
              <div className="tpl-bar" style={{ opacity: 0.4, marginTop: 2 }} />
              <div className="tpl-line" />
              <div className="tpl-line short" />
              <span className="tpl-label">{t.label}</span>
            </button>
          ))}
        </div>

        <p className="sidebar-section-title" style={{ padding: '12px 4px 6px' }}>Accent</p>
        <div className="color-row">
          {COLOR_SCHEMES.map(c => (
            <div
              key={c.id}
              className={`color-dot ${activeColor === c.id ? 'active' : ''}`}
              style={{ background: c.hex }}
              onClick={() => setActiveColor(c.id)}
              title={c.label}
            />
          ))}
          <label
            className={`color-dot custom-color-dot ${activeColor.startsWith('#') ? 'active' : ''}`}
            style={{
              background: activeColor.startsWith('#')
                ? activeColor
                : 'linear-gradient(45deg, #ff0000, #ff7f00, #ffff00, #00ff00, #0000ff, #4b0082, #8b00ff)',
              display: 'block'
            }}
            title="Custom Accent Color"
          >
            <input
              type="color"
              value={activeColor.startsWith('#') ? activeColor : '#7c6af7'}
              onChange={e => setActiveColor(e.target.value)}
              style={{ display: 'none' }}
            />
          </label>
        </div>

        <p className="sidebar-section-title" style={{ padding: '16px 4px 6px' }}>Typography</p>
        <div className="font-grid">
          {FONT_SCHEMES.map(f => (
            <button
              key={f.id}
              className={`font-btn ${activeFont === f.id ? 'active' : ''}`}
              onClick={() => setActiveFont(f.id)}
              title={f.label}
            >
              <span className="font-btn-preview" style={{
                fontFamily: f.id === 'sans' ? 'Inter' :
                            f.id === 'outfit' ? 'Outfit' :
                            f.id === 'serif' ? 'Georgia' :
                            f.id === 'lora' ? 'Lora' :
                            f.id === 'merriweather' ? 'Merriweather' : 'JetBrains Mono'
              }}>Aa</span>
              <span className="font-btn-label">{f.label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
