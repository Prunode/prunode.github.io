"use client";
import styles from "./page.module.css";
import { useState } from "react";

export default function Home() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("npm install -g prunode");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        
        {/* HERO SECTION */}
        <section className={styles.hero}>
          <div className={styles.logoWrapper}>
            <svg viewBox="0 0 256 256" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.logoSvg}>
              <rect width="256" height="256" rx="56" fill="#09090B"/>
              <g transform="translate(128, 128) scale(1.35) translate(-136, -132)">
                <path d="M 128 190 L 128 136" stroke="#EDEDED" strokeWidth="12" strokeLinecap="round"/>
                <path d="M 128 136 L 76 84" stroke="#EDEDED" strokeWidth="12" strokeLinecap="round"/>
                <path d="M 128 136 L 152 112" stroke="#EDEDED" strokeWidth="12" strokeLinecap="round"/>
                <path d="M 172 108 L 196 84" stroke="#EF4444" strokeWidth="12" strokeLinecap="round"/>
                <circle cx="128" cy="136" r="12" fill="#09090B" stroke="#EDEDED" strokeWidth="8"/>
                <circle cx="76" cy="84" r="12" fill="#09090B" stroke="#EDEDED" strokeWidth="8"/>
                <circle cx="196" cy="84" r="12" fill="#09090B" stroke="#EF4444" strokeWidth="8"/>
              </g>
            </svg>
          </div>
          
          <h1 className={styles.title}>Prunode</h1>
          <p className={styles.subtitle}>Cross-Language Dead Code & Blast Radius Engine.</p>
          
          <div className={styles.installBox} onClick={handleCopy}>
            <span className={styles.prompt}>$</span>
            <span className={styles.command}>npm install -g prunode</span>
            <button className={styles.copyBtn} aria-label="Copy">
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
        </section>

        <div className={styles.divider}></div>

        {/* QUICK START SECTION */}
        <section className={styles.quickStart}>
          <h2 className={styles.sectionTitle}>Quick Start</h2>
          <div className={styles.commandsGrid}>
            <div className={styles.cmdCard}>
              <div className={styles.cmdHeader}>Scan Directory</div>
              <code>prunode scan .</code>
            </div>
            <div className={styles.cmdCard}>
              <div className={styles.cmdHeader}>Interactive Dashboard</div>
              <code>prunode serve .</code>
            </div>
            <div className={styles.cmdCard}>
              <div className={styles.cmdHeader}>Auto-Fix (Prune)</div>
              <code>prunode scan . --prune</code>
            </div>
          </div>
        </section>

        <div className={styles.divider}></div>

        {/* FEATURES SECTION */}
        <section className={styles.features}>
          <h2 className={styles.sectionTitle}>Core Features</h2>
          <div className={styles.featuresGrid}>
            
            <div className={styles.featureItem}>
              <div className={styles.iconBox}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
              </div>
              <div>
                <h3>Powerful CLI</h3>
                <p>Instantly scan and prune dead code directly from your terminal.</p>
              </div>
            </div>

            <div className={styles.featureItem}>
              <div className={styles.iconBox}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="6" cy="6" r="3"></circle><circle cx="6" cy="18" r="3"></circle><line x1="20" y1="4" x2="8.12" y2="15.88"></line><line x1="14.47" y1="14.48" x2="20" y2="20"></line><line x1="8.12" y1="8.12" x2="12" y2="12"></line></svg>
              </div>
              <div>
                <h3>Cross-Language</h3>
                <p>TypeScript, JavaScript, Python (FastAPI).</p>
              </div>
            </div>

            <div className={styles.featureItem}>
              <div className={styles.iconBox}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"></circle><line x1="3" y1="12" x2="9" y2="12"></line><line x1="15" y1="12" x2="21" y2="12"></line><line x1="12" y1="3" x2="12" y2="9"></line><line x1="12" y1="15" x2="12" y2="21"></line></svg>
              </div>
              <div>
                <h3>Automated PR Bot</h3>
                <p>Flags dead code right in GitHub Pull Requests.</p>
              </div>
            </div>

            <div className={styles.featureItem}>
              <div className={styles.iconBox}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
              </div>
              <div>
                <h3>Runtime Telemetry</h3>
                <p>Tracks real-world production traffic.</p>
              </div>
            </div>

          </div>
        </section>

        <div className={styles.divider}></div>

        {/* FOOTER */}
        <footer className={styles.footer}>
          <div className={styles.footerLinks}>
            <a href="https://github.com/Prunode/Prunode" target="_blank" rel="noopener noreferrer">GitHub Source</a>
            <span className={styles.separator}>•</span>
            <a href="https://www.npmjs.com/package/prunode" target="_blank" rel="noopener noreferrer">NPM Registry</a>
            <span className={styles.separator}>•</span>
            <a href="https://marketplace.visualstudio.com/items?itemName=bijanmurmu.prunode-vscode" target="_blank" rel="noopener noreferrer">VS Code Extension</a>
            <span className={styles.separator}>•</span>
            <a href="#">Documentation</a>
          </div>
          <p className={styles.copyright}>© {new Date().getFullYear()} Prunode.</p>
        </footer>
        
      </div>
    </main>
  );
}
