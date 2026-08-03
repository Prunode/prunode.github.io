"use client";
import styles from "./page.module.css";
import { useState } from "react";

export default function Home() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("npx prunode-scan .");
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
            <div className={styles.badge}>Prunode 1.0</div>
            <h1 className={styles.title}>Precision Dead Code Elimination.</h1>
            <p className={styles.subtitle}>
              An enterprise-grade AST parser and monorepo analyzer. Keep your Node.js and TypeScript codebases flawlessly clean with zero false positives.
            </p>
            
            <div className={styles.installBox} onClick={handleCopy}>
              <span className={styles.prompt}>$</span>
              <span className={styles.command}>npx prunode-scan .</span>
              <button className={styles.copyBtn} aria-label="Copy">
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>
        </div>

        {/* Feature 1: AST */}
        <div className={`${styles.bentoCard} ${styles.featureCard}`}>
          <div className={styles.iconBox}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
          </div>
          <h3>Deep AST Parsing</h3>
          <p>Analyzes your abstract syntax tree for unparalleled accuracy.</p>
        </div>

        {/* Feature 2: Monorepo */}
        <div className={`${styles.bentoCard} ${styles.featureCard}`}>
          <div className={styles.iconBox}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
          </div>
          <h3>Monorepo Native</h3>
          <p>Built from the ground up to understand cross-package workspace imports.</p>
        </div>

        {/* Feature 3: Speed */}
        <div className={`${styles.bentoCard} ${styles.featureCard} ${styles.spanTwo}`}>
          <div className={styles.speedVisual}>
            <div className={styles.bar}></div>
            <div className={styles.bar}></div>
            <div className={styles.bar}></div>
          </div>
          <div className={styles.featureContent}>
            <h3>Blazing Fast Execution</h3>
            <p>Engineered to scan massive enterprise codebases in mere milliseconds, never slowing down your workflow.</p>
          </div>
        </div>

        {/* Links Card */}
        <div className={`${styles.bentoCard} ${styles.linksCard}`}>
          <a href="https://github.com/Prunode/Prunode" target="_blank" rel="noopener noreferrer" className={styles.linkButton}>
            View Documentation <span className={styles.arrow}>→</span>
          </a>
          <a href="https://github.com/Prunode/Prunode" target="_blank" rel="noopener noreferrer" className={styles.linkButton}>
            GitHub Repository <span className={styles.arrow}>→</span>
          </a>
        </div>

      </div>
    </main>
  );
}
