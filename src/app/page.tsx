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
      <div className={styles.ambientLight}></div>

      <div className={styles.bentoContainer}>
        
        {/* Main Hero Card (Large) */}
        <div className={`${styles.bentoCard} ${styles.heroCard}`}>
          <div className={styles.heroContent}>
            <div className={styles.badge}>P.</div>
            <h1 className={styles.title}>Prunode</h1>
            <p className={styles.subtitle}>
              Cross-Language Dead Code & Blast Radius Engine.
            </p>
            
            <div className={styles.installBox} onClick={handleCopy}>
              <span className={styles.prompt}>$</span>
              <span className={styles.command}>npm install -g prunode</span>
              <button className={styles.copyBtn} aria-label="Copy">
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>
        </div>

        {/* Quick Start Card (spans 1 col, 2 rows) */}
        <div className={`${styles.bentoCard} ${styles.quickStartCard}`}>
          <h3>Quick Start</h3>
          
          <div className={styles.commandBlock}>
            <p>Scan your current directory:</p>
            <code>prunode scan .</code>
          </div>
          
          <div className={styles.commandBlock}>
            <p>Interactive Dashboard:</p>
            <code>prunode serve .</code>
          </div>
          
          <div className={styles.commandBlock}>
            <p>Auto-Fix (Prune):</p>
            <code>prunode scan . --prune</code>
          </div>
        </div>

        {/* Feature 1: CLI */}
        <div className={`${styles.bentoCard} ${styles.featureCard}`}>
          <div className={styles.iconBox}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
          </div>
          <h3>Powerful CLI</h3>
          <p>Instantly scan and prune dead code directly from your terminal.</p>
        </div>

        {/* Feature 2: Cross Language */}
        <div className={`${styles.bentoCard} ${styles.featureCard}`}>
          <div className={styles.iconBox}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="6" cy="6" r="3"></circle><circle cx="6" cy="18" r="3"></circle><line x1="20" y1="4" x2="8.12" y2="15.88"></line><line x1="14.47" y1="14.48" x2="20" y2="20"></line><line x1="8.12" y1="8.12" x2="12" y2="12"></line></svg>
          </div>
          <h3>Cross-Language</h3>
          <p>TypeScript, JavaScript, Python (FastAPI).</p>
        </div>

        {/* Feature 3: PR Bot */}
        <div className={`${styles.bentoCard} ${styles.featureCard}`}>
          <div className={styles.iconBox}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="3"></circle><line x1="3" y1="12" x2="9" y2="12"></line><line x1="15" y1="12" x2="21" y2="12"></line><line x1="12" y1="3" x2="12" y2="9"></line><line x1="12" y1="15" x2="12" y2="21"></line></svg>
          </div>
          <h3>Automated GitHub PR Bot</h3>
          <p>Flags dead code right in Pull Requests.</p>
        </div>

        {/* Feature 4: Telemetry */}
        <div className={`${styles.bentoCard} ${styles.featureCard}`}>
          <div className={styles.iconBox}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
          </div>
          <h3>Runtime Telemetry</h3>
          <p>Tracks real-world production traffic.</p>
        </div>

        {/* Links Card */}
        <div className={`${styles.bentoCard} ${styles.linksCard}`}>
          <div className={styles.footerLinks}>
            <a href="https://github.com/Prunode/Prunode" target="_blank" rel="noopener noreferrer">GitHub Source</a>
            <span className={styles.separator}>|</span>
            <a href="https://www.npmjs.com/package/prunode" target="_blank" rel="noopener noreferrer">NPM Registry</a>
            <span className={styles.separator}>|</span>
            <a href="https://marketplace.visualstudio.com/items?itemName=bijanmurmu.prunode-vscode" target="_blank" rel="noopener noreferrer">VS Code Extension</a>
            <span className={styles.separator}>|</span>
            <a href="#">Documentation</a>
          </div>
        </div>

      </div>
    </main>
  );
}
