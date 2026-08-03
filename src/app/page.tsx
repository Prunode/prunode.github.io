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
      <div className={styles.splitLayout}>
        
        {/* LEFT COLUMN: Bespoke Animated Logo */}
        <div className={styles.visualColumn}>
          <div className={styles.logoStage}>
            <svg viewBox="0 0 256 256" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.customSvg}>
              {/* Background removed to blend with the page */}
              <g transform="translate(128, 128) scale(1.35) translate(-136, -132)">
                
                {/* Main Tree (Static) */}
                <path d="M 128 190 L 128 136" stroke="#EDEDED" strokeWidth="12" strokeLinecap="round"/>
                <path d="M 128 136 L 76 84" stroke="#EDEDED" strokeWidth="12" strokeLinecap="round"/>
                <path d="M 128 136 L 152 112" stroke="#EDEDED" strokeWidth="12" strokeLinecap="round"/>
                <circle cx="128" cy="136" r="12" fill="#09090B" stroke="#EDEDED" strokeWidth="8"/>
                <circle cx="76" cy="84" r="12" fill="#09090B" stroke="#EDEDED" strokeWidth="8"/>
                
                {/* Severed Branch (Animated) */}
                <g className={styles.fallingNode}>
                  <path d="M 172 108 L 196 84" stroke="#EF4444" strokeWidth="12" strokeLinecap="round"/>
                  <circle cx="196" cy="84" r="12" fill="#09090B" stroke="#EF4444" strokeWidth="8"/>
                </g>
              </g>
            </svg>
          </div>
        </div>

        {/* RIGHT COLUMN: Typography & Content */}
        <div className={styles.contentColumn}>
          
          <header className={styles.header}>
            <h1 className={styles.title}>Prunode</h1>
            <p className={styles.subtitle}>Cross-Language Dead Code & Blast Radius Engine.</p>
          </header>

          <div className={styles.installInteraction}>
            <p className={styles.installLabel}>Install Globally</p>
            <div className={styles.rawCommand} onClick={handleCopy}>
              <span className={styles.cli}>$ npm install -g prunode</span>
              <span className={styles.copyFeedback}>{copied ? "Copied" : "Copy"}</span>
            </div>
          </div>

          <div className={styles.quickStartGrid}>
            <div className={styles.qsItem}>
              <span className={styles.qsLabel}>Scan</span>
              <span className={styles.qsCmd}>prunode scan .</span>
            </div>
            <div className={styles.qsItem}>
              <span className={styles.qsLabel}>Dashboard</span>
              <span className={styles.qsCmd}>prunode serve .</span>
            </div>
            <div className={styles.qsItem}>
              <span className={styles.qsLabel}>Prune</span>
              <span className={styles.qsCmd}>prunode scan . --prune</span>
            </div>
          </div>

          <div className={styles.featuresList}>
            <div className={styles.featureRow}>
              <span className={styles.fDot}></span>
              <span className={styles.fText}><strong>Powerful CLI:</strong> Scan and prune instantly.</span>
            </div>
            <div className={styles.featureRow}>
              <span className={styles.fDot}></span>
              <span className={styles.fText}><strong>Cross-Language:</strong> TS, JS, Python (FastAPI).</span>
            </div>
            <div className={styles.featureRow}>
              <span className={styles.fDot}></span>
              <span className={styles.fText}><strong>Automated Bot:</strong> Flags dead code in GitHub PRs.</span>
            </div>
            <div className={styles.featureRow}>
              <span className={styles.fDot}></span>
              <span className={styles.fText}><strong>Telemetry:</strong> Tracks real-world production traffic.</span>
            </div>
          </div>

          <footer className={styles.links}>
            <a href="https://github.com/Prunode/Prunode" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.npmjs.com/package/prunode" target="_blank" rel="noopener noreferrer">NPM Registry</a>
            <a href="https://marketplace.visualstudio.com/items?itemName=bijanmurmu.prunode-vscode" target="_blank" rel="noopener noreferrer">VS Code Extension</a>
          </footer>

        </div>
      </div>
    </main>
  );
}
