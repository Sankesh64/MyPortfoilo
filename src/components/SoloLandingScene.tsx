import { useEffect, useMemo, useRef, useState } from "react";

interface SoloLandingSceneProps {
  onEnter: () => void;
}

const RUNES = ["ᛟ", "ᚷ", "ᚹ", "ᚱ", "ᛞ", "ᛗ", "ᚦ"];

/**
 * Cinematic Solo-Levelling style landing.
 * - Background video (scene.mp4) with vignette + scanlines
 * - Floating mana particles + drifting runes
 * - "Arise." card, glowing title, ENTER THE DUNGEON button
 * - Triggers gate-open transition via onEnter()
 */
export function SoloLandingScene({ onEnter }: SoloLandingSceneProps) {
  const [opening, setOpening] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const particles = useMemo(
    () =>
      Array.from({ length: 38 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 3 + Math.random() * 5,
        duration: 9 + Math.random() * 12,
        delay: Math.random() * 10,
        drift: `${(Math.random() - 0.5) * 120}px`,
        hue: Math.random() > 0.5 ? "#4f8ef7" : "#9b59ff",
      })),
    [],
  );

  const runes = useMemo(
    () =>
      Array.from({ length: 14 }).map((_, i) => ({
        id: i,
        char: RUNES[i % RUNES.length],
        top: Math.random() * 90,
        left: Math.random() * 95,
        size: 1.5 + Math.random() * 2.5,
        duration: 14 + Math.random() * 18,
        delay: Math.random() * 8,
      })),
    [],
  );

  const handleEnter = () => {
    if (opening) return;
    setOpening(true);
    // Total transition ~1.8s — then reveal portfolio
    window.setTimeout(() => onEnter(), 1750);
  };

  useEffect(() => {
    // Some browsers block autoplay until interaction; force a play attempt
    videoRef.current?.play().catch(() => {});
  }, []);

  return (
    <>
      <section className="sl-landing" aria-label="Solo Levelling themed portfolio entrance">
        <video
          ref={videoRef}
          className="sl-video-bg"
          src="/scene.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
        <div className="sl-vignette" aria-hidden="true" />
        <div className="sl-scanlines" aria-hidden="true" />

        <div className="sl-particles" aria-hidden="true">
          {particles.map((p) => (
            <span
              key={p.id}
              className="sl-particle"
              style={
                {
                  left: `${p.left}%`,
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  background: p.hue,
                  boxShadow: `0 0 12px 2px ${p.hue}`,
                  animationDuration: `${p.duration}s`,
                  animationDelay: `${p.delay}s`,
                  ["--drift" as string]: p.drift,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        <div className="sl-runes" aria-hidden="true">
          {runes.map((r) => (
            <span
              key={r.id}
              className="sl-rune"
              style={{
                top: `${r.top}%`,
                left: `${r.left}%`,
                fontSize: `${r.size}rem`,
                animationDuration: `${r.duration}s`,
                animationDelay: `${r.delay}s`,
              }}
            >
              {r.char}
            </span>
          ))}
        </div>

        {/* Top Right CV Button */}
        <a href="/cv.pdf" target="_blank" rel="noopener noreferrer" className="sl-cv-btn">
          [ Download CV ]
        </a>

        {/* Bottom Left Avatar Footer */}
        <div className="sl-avatar-footer">
          <img src="/avtar.png.png" alt="Sankesh Pal" className="sl-avatar-img" />
          <span className="sl-avatar-name">SANKESH PAL</span>
        </div>

        <div className="sl-content">
          <h1 className="sl-title">SANKESH PAL</h1>
          <div className="sl-arise-card">Arise.</div>

          <button
            type="button"
            className="sl-enter-btn"
            onClick={handleEnter}
            aria-label="Enter the dungeon and view portfolio"
          >
            [ Enter the Dungeon ]
          </button>
        </div>
      </section>

      {/* Gate-open transition layer */}
      <div className={`sl-gate ${opening ? "active" : ""}`} aria-hidden="true">
        <div className="sl-gate-flash" />
        <div className="sl-gate-ring" />
        <div className="sl-gate-crack" />
        <div className="sl-gate-blackout" />
      </div>
    </>
  );
}
