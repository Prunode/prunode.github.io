"use client";
import { useState, useEffect, useRef } from "react";
import styles from "./page.module.css";

type View = "home" | "features" | "install";

export default function Home() {
  const [view, setView] = useState<View>("home");
  const [input, setInput] = useState("");
  const [mounted, setMounted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMounted(true);
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const handleCommand = (cmd: string) => {
    const normalized = cmd.toLowerCase().trim();
    if (normalized === "features") setView("features");
    else if (normalized === "install") setView("install");
    else if (normalized === "home" || normalized === "clear") setView("home");
    else if (normalized === "github") window.open("https://github.com/Prunode/Prunode", "_blank");
    setInput("");
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleCommand(input);
    }
  };

  if (!mounted) return null;

  return (
    <main className={styles.main}>
      <div className={styles.particleBg}>
        {/* Animated grid background */}
        <div className={styles.grid}></div>
        <div className={styles.glow}></div>
      </div>

      <div className={styles.interface}>
        {view === "home" && (
          <div className={`${styles.content} ${styles.fadeIn}`}>
            <h1 className={styles.glitchText} data-text="PRUNODE">PRUNODE</h1>
            <p className={styles.subtitle}>Execute commands to navigate the AST.</p>
          </div>
        )}

        {view === "features" && (
          <div className={`${styles.content} ${styles.fadeIn}`}>
            <h2 className={styles.viewTitle}>/features</h2>
            <ul className={styles.featureList}>
              <li><span>[01]</span> Deep AST Parsing & Elimination</li>
              <li><span>[02]</span> Native Monorepo Workspace Support</li>
              <li><span>[03]</span> Instant CI/CD Workflow Checks</li>
              <li><span>[04]</span> Blazing Fast Execution</li>
            </ul>
          </div>
        )}

        {view === "install" && (
          <div className={`${styles.content} ${styles.fadeIn}`}>
            <h2 className={styles.viewTitle}>/install</h2>
            <div className={styles.codeBlock}>
              <code>npm install -g prunode</code>
              <code>prunode scan .</code>
            </div>
            <p className={styles.successMsg}>Ready to prune.</p>
          </div>
        )}

        <div className={styles.commandPalette}>
          <div className={styles.inputWrapper}>
            <span className={styles.prompt}>&gt;</span>
            <input 
              ref={inputRef}
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              className={styles.input}
              placeholder="Type 'features', 'install', or 'github'..."
              autoFocus
              autoComplete="off"
              spellCheck="false"
            />
          </div>
          <div className={styles.suggestions}>
            <button onClick={() => handleCommand("features")}>features</button>
            <button onClick={() => handleCommand("install")}>install</button>
            <button onClick={() => handleCommand("github")}>github</button>
            {view !== "home" && <button onClick={() => handleCommand("home")}>home</button>}
          </div>
        </div>
      </div>
    </main>
  );
}
