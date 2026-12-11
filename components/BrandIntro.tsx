"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export function BrandIntro() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let alreadySeen = false;
    try { alreadySeen = sessionStorage.getItem("jetsetr-intro-seen") === "1"; } catch {}
    if (alreadySeen) {
      document.documentElement.classList.remove("intro-pending");
      return;
    }

    try { sessionStorage.setItem("jetsetr-intro-seen", "1"); } catch {}
    setVisible(true);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduced ? 650 : 2450;
    const timer = window.setTimeout(() => {
      setVisible(false);
      document.documentElement.classList.remove("intro-pending");
    }, duration);
    return () => window.clearTimeout(timer);
  }, []);

  function skipIntro() {
    setVisible(false);
    document.documentElement.classList.remove("intro-pending");
  }

  if (!visible) return null;

  return (
    <div className="jet-intro" role="status" aria-label="Welcome to Jetsetr">
      <div className="jet-intro-glow" />
      <div className="jet-intro-content">
        <div className="jet-intro-mark"><Image src="/images/jetsetr-logo.png" alt="" width={56} height={56} priority /></div>
        <div className="jet-intro-word-wrap">
          <span className="jet-intro-word">Jetsetr</span>
          <span className="jet-intro-tag">TRAVEL, THOUGHTFULLY.</span>
        </div>
        <svg className="jet-intro-route" viewBox="0 0 440 56" aria-hidden="true">
          <path className="jet-route-base" d="M8 34 C92 34 105 8 176 18 S280 55 432 15" />
          <path className="jet-route-draw" d="M8 34 C92 34 105 8 176 18 S280 55 432 15" />
          <circle className="jet-route-dot" cx="432" cy="15" r="4" />
        </svg>
      </div>
      <div className="jet-intro-foot"><span>INDIA</span><i /><span>THE WORLD</span><i /><span>YOUR WAY</span></div>
      <button type="button" className="jet-intro-skip" onClick={skipIntro}>Skip intro <span>↗</span></button>
    </div>
  );
}
