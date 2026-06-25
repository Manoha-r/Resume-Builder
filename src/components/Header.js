import React, { useRef, useCallback } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import './Header.css';

const VIEWS = [
  { id: 'form', label: 'Edit', icon: '✏️' },
  { id: 'split', label: 'Split', icon: '⚡' },
  { id: 'preview', label: 'Preview', icon: '👁' },
];

export default function Header({ view, setView, resumeData, activeTemplate, activeColor, showToast }) {
  const downloading = useRef(false);

  const handleDownloadPDF = useCallback(async () => {
    if (downloading.current) return;
    downloading.current = true;

    const previewEl = document.getElementById('resume-preview-content');
    if (!previewEl) {
      showToast('Switch to Preview or Split view first', 'error');
      downloading.current = false;
      return;
    }

    showToast('Generating PDF…', 'info');
    try {
      const canvas = await html2canvas(previewEl, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false,
        onclone: (clonedDoc) => {
          const clonedEl = clonedDoc.getElementById('resume-preview-content');
          if (clonedEl) {
            clonedEl.style.width = '794px';
            clonedEl.style.minHeight = '1123px';
          }
        }
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
      const pdfW = pdf.internal.pageSize.getWidth();
      const pdfH = pdf.internal.pageSize.getHeight();
      const ratio = canvas.width / canvas.height;

      // Calculate width and height to fit on exactly one page while maintaining aspect ratio
      let imgW = pdfW;
      let imgH = pdfW / ratio;

      if (imgH > pdfH) {
        imgH = pdfH;
        imgW = pdfH * ratio;
      }

      // Center the image on the PDF page
      const xOffset = (pdfW - imgW) / 2;
      const yOffset = (pdfH - imgH) / 2;

      pdf.addImage(imgData, 'PNG', xOffset, yOffset, imgW, imgH);

      const name = resumeData.personalInfo.fullName?.replace(/\s+/g, '_') || 'resume';
      pdf.save(`${name}_Resume.pdf`);
      showToast('✅ PDF downloaded!', 'success');
    } catch (err) {
      console.error(err);
      showToast('PDF generation failed. Try Preview view.', 'error');
    } finally {
      downloading.current = false;
    }
  }, [resumeData, showToast]);

  const handleShareLink = useCallback(() => {
    try {
      const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(resumeData))));
      const url = `${window.location.origin}${window.location.pathname}?r=${encoded}`;
      if (url.length < 8000) {
        navigator.clipboard?.writeText(url).then(() => {
          showToast('🔗 Share link copied!', 'success');
        }).catch(() => {
          showToast('Could not copy link automatically', 'error');
        });
      } else {
        showToast('Resume too large to share via link. Download PDF instead.', 'info');
      }
    } catch {
      showToast('Share failed', 'error');
    }
  }, [resumeData, showToast]);

  return (
    <header className="header">
      <div className="header-left">
        <div className="header-logo">
          <span className="logo-icon">⚡</span>
          <span className="logo-text">Resume Builder</span>
        </div>
      </div>

      <div className="header-center">
        <div className="view-switcher">
          {VIEWS.map(v => (
            <button
              key={v.id}
              className={`view-btn ${view === v.id ? 'active' : ''}`}
              onClick={() => setView(v.id)}
              title={v.label}
            >
              <span>{v.icon}</span>
              <span className="view-label">{v.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="header-right">
        <button className="btn-ghost" onClick={handleShareLink} title="Share resume link">
          🔗 Share
        </button>
        <button className="btn-primary" onClick={handleDownloadPDF} title="Download as PDF">
          ⬇ PDF
        </button>
      </div>
    </header>
  );
}
