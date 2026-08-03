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
      {/* Background blobs for aesthetics */}
      <div className={styles.blob1}></div>
      <div className={styles.blob2}></div>

      <nav className={styles.nav}>
        <div className={styles.logo}>
          <span className="gradient-text">Prunode</span>
        </div>
        <div className={styles.navLinks}>
          <a href="#features">Features</a>
          <a href="https://github.com/Prunode/Prunode" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </nav>

      <section className={styles.hero}>
        <div className={styles.heroBadge}>v1.0.0 Now Available</div>
        <h1 className={styles.title}>
          Eliminate Dead Code.<br />
          <span className="gradient-text">Instantly.</span>
        </h1>
        <p className={styles.subtitle}>
          The next-generation AST parser and monorepo analyzer designed to keep your Node.js and TypeScript projects incredibly clean and fast.
        </p>

        <div className={styles.ctaWrapper}>
          <div className={styles.terminal} onClick={handleCopy}>
            <span className={styles.prompt}>$</span>
            <span className={styles.command}>npx prunode-scan .</span>
            <button className={styles.copyBtn} aria-label="Copy command">
              {copied ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
              )}
            </button>
          </div>
          <div className={styles.heroActions}>
            <a href="#features" className={styles.primaryBtn}>Explore Features</a>
            <a href="https://github.com/Prunode/Prunode" className={styles.secondaryBtn}>View Source</a>
          </div>
        </div>
      </section>

      <section id="features" className={styles.features}>
        <h2 className={styles.sectionTitle}>Built for Scale</h2>
        <div className={styles.grid}>
          <div className={styles.card}>
            <div className={styles.iconWrapper}>🔍</div>
            <h3>Deep AST Parsing</h3>
            <p>Understands your abstract syntax tree to find exactly where variables and imports are unused, ensuring zero false positives.</p>
          </div>
          <div className={styles.card}>
            <div className={styles.iconWrapper}>📦</div>
            <h3>Monorepo Native</h3>
            <p>Built to understand NPM workspaces and complex package dependencies. Seamlessly analyzes cross-package imports.</p>
          </div>
          <div className={styles.card}>
            <div className={styles.iconWrapper}>🤖</div>
            <h3>CI/CD Ready</h3>
            <p>Integrates flawlessly with GitHub Actions. Fail your pull requests instantly if dead code tries to sneak into main.</p>
          </div>
          <div className={styles.card}>
            <div className={styles.iconWrapper}>⚡</div>
            <h3>Blazing Fast</h3>
            <p>Engineered for maximum performance, scanning massive codebases in milliseconds to save your team countless hours.</p>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <p>© {new Date().getFullYear()} Prunode. Open source software.</p>
      </footer>
    </main>
  );
}
