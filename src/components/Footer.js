import React from 'react';
import './Footer.css';

const AUTHOR_NAME = process.env.REACT_APP_AUTHOR_NAME || 'Your Full Name';
const AUTHOR_EMAIL = process.env.REACT_APP_AUTHOR_EMAIL || 'your@email.com';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-left">
          <span className="footer-logo">⚡ Resume Builder</span>
          <span className="footer-sep">·</span>
          <span className="footer-author">
            Built by <strong>{AUTHOR_NAME}</strong> · <a href={`mailto:${AUTHOR_EMAIL}`}>{AUTHOR_EMAIL}</a>
          </span>
        </div>
        <div className="footer-right">
          <span className="footer-tagline">Free forever</span>
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="dh-btn"
          >
            🚀 Built for Digital Heroes
          </a>
        </div>
      </div>
    </footer>
  );
}
