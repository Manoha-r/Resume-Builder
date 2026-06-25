import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ResumeForm from './components/ResumeForm';
import ResumePreview from './components/ResumePreview';
import Footer from './components/Footer';
import Toast from './components/Toast';
import './App.css';

const initialResumeData = {
  personalInfo: {
    fullName: '',
    jobTitle: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    website: '',
    summary: '',
  },
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  languages: [],
};

function App() {
  const [resumeData, setResumeData] = useState(initialResumeData);
  const [activeSection, setActiveSection] = useState('personalInfo');
  const [activeTemplate, setActiveTemplate] = useState('modern');
  const [activeColor, setActiveColor] = useState('violet');
  const [activeFont, setActiveFont] = useState('serif');
  const [toast, setToast] = useState(null);
  const [view, setView] = useState('split'); // 'split' | 'form' | 'preview'

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => setToast(null), 3500);
  }, []);

  const updateResumeData = useCallback((section, data) => {
    setResumeData(prev => ({ ...prev, [section]: data }));
  }, []);

  return (
    <div className="app">
      <Header
        view={view}
        setView={setView}
        resumeData={resumeData}
        activeTemplate={activeTemplate}
        activeColor={activeColor}
        showToast={showToast}
      />
      <div className={`app-body view-${view}`}>
        <Sidebar
          activeSection={activeSection}
          setActiveSection={setActiveSection}
          activeTemplate={activeTemplate}
          setActiveTemplate={setActiveTemplate}
          activeColor={activeColor}
          setActiveColor={setActiveColor}
          activeFont={activeFont}
          setActiveFont={setActiveFont}
          resumeData={resumeData}
        />
        <main className="app-main">
          {(view === 'split' || view === 'form') && (
            <div className="form-panel">
              <ResumeForm
                resumeData={resumeData}
                updateResumeData={updateResumeData}
                activeSection={activeSection}
                setActiveSection={setActiveSection}
                showToast={showToast}
              />
            </div>
          )}
          {(view === 'split' || view === 'preview') && (
            <div className="preview-panel">
              <ResumePreview
                resumeData={resumeData}
                template={activeTemplate}
                colorScheme={activeColor}
                fontStyle={activeFont}
              />
            </div>
          )}
        </main>
      </div>
      <Footer />
      {toast && <Toast toast={toast} onDismiss={() => setToast(null)} />}
    </div>
  );
}

export default App;
