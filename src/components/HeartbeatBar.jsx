import { useEffect, useRef, useState } from "react";

/* Authentic single-beat P-QRS-T waveform offset normalized in [-1, 1] */
function ecgOffset(u, ampScale) {
  let v = 0;
  v += 0.17 * Math.exp(-Math.pow((u + 0.5) / 0.1, 2)); // P wave
  v += -0.24 * Math.exp(-Math.pow((u + 0.13) / 0.036, 2)); // Q dip
  v += 1.0 * Math.exp(-Math.pow(u / 0.042, 2)); // R peak
  v += -0.36 * Math.exp(-Math.pow((u - 0.125) / 0.042, 2)); // S dip
  v += 0.27 * Math.exp(-Math.pow((u - 0.5) / 0.135, 2)); // T wave
  return v * ampScale;
}

function subtleNoise(t) {
  return (
    Math.sin(t * 29.3) * 0.014 +
    Math.sin(t * 71.7 + 1.1) * 0.008 +
    Math.cos(t * 113.1 + 2.4) * 0.005
  );
}

function getMaxScroll() {
  return Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
}

function computeScrollProgress() {
  return Math.min(1, Math.max(0, window.scrollY / getMaxScroll()));
}

const COLORS = {
  ghostLight: "rgba(22, 22, 21, 0.18)",
  ghostDark: "rgba(255, 255, 255, 0.24)",
  activeTrace: "#c0352b",
  activeTraceDark: "#e0483d",
};

export default function HeartbeatBar({ routeKey, isResumePage, onActiveSectionChange }) {
  const stripRef = useRef(null);
  const canvasRef = useRef(null);
  const readoutRef = useRef(null);
  const tooltipRef = useRef(null);

  const [pctText, setPctText] = useState("00%");
  const [sectionLabel, setSectionLabel] = useState(isResumePage ? "HEADER" : "INTRO");
  const [isOnDark, setIsOnDark] = useState(!isResumePage);
  const [isScrolling, setIsScrolling] = useState(false);

  const onActiveSectionChangeRef = useRef(onActiveSectionChange);
  onActiveSectionChangeRef.current = onActiveSectionChange;

  useEffect(() => {
    const strip = stripRef.current;
    const canvas = canvasRef.current;
    if (!strip || !canvas) return;

    const ctx = canvas.getContext("2d");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let samples = new Float32Array(0);
    let targetProgress = 0;
    let displayProgress = 0;
    let lastProgress = 0;
    let velocity = 0;
    let rafId = null;
    let scrollIdleTimer = null;
    let isDragging = false;
    let lastPct = -1;
    let lastLabel = "";
    let lastDark = null;
    let lastNavId = "";

    function getSections() {
      return Array.from(document.querySelectorAll("[data-hb-section]"));
    }

    function isOverDarkSection() {
      if (isResumePage) return false;
      const intro = document.getElementById("intro");
      if (!intro) return false;
      const stripRect = strip.getBoundingClientRect();
      const introRect = intro.getBoundingClientRect();
      const stripMidY = stripRect.top + stripRect.height * 0.5;
      return introRect.top <= stripMidY && introRect.bottom >= stripMidY;
    }

    function buildBeatCenters() {
      const sectionEls = getSections();
      const max = getMaxScroll();
      const headerH = document.querySelector(".site-header")?.offsetHeight || 100;
      let centers = [];

      if (sectionEls.length > 0 && document.documentElement.scrollHeight > window.innerHeight + 60) {
        centers = sectionEls.map((el, idx) => {
          const rect = el.getBoundingClientRect();
          const absTop = rect.top + window.scrollY - headerH;
          const ratio = idx === 0 && absTop <= 24 ? 0.08 : Math.min(0.95, Math.max(0.06, absTop / max));
          return {
            ratio,
            amp: 0.92 + ((idx * 37) % 14) / 100,
          };
        });
        if (centers[centers.length - 1].ratio < 0.86) {
          centers.push({ ratio: 0.93, amp: 0.84 });
        }
      } else {
        centers = [0.16, 0.38, 0.62, 0.84].map((ratio, idx) => ({
          ratio,
          amp: 0.9 + (idx % 2) * 0.08,
        }));
      }

      const augmented = [];
      for (let i = 0; i < centers.length; i++) {
        augmented.push(centers[i]);
        const next = centers[i + 1];
        if (next && next.ratio - centers[i].ratio > 0.23) {
          augmented.push({
            ratio: (centers[i].ratio + next.ratio) / 2,
            amp: 0.56,
          });
        }
      }
      return augmented;
    }

    function rebuildWaveform() {
      const rect = strip.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const beats = buildBeatCenters();
      const baselineY = height * 0.66;
      const maxPeakH = height * 0.5;
      const halfWindowPx = Math.max(30, Math.min(56, width * 0.042));

      samples = new Float32Array(width + 1);
      for (let x = 0; x <= width; x++) {
        const r = x / width;
        let yOffset = subtleNoise(r);
        for (let i = 0; i < beats.length; i++) {
          const dx = x - beats[i].ratio * width;
          if (Math.abs(dx) <= halfWindowPx) {
            yOffset += ecgOffset(dx / halfWindowPx, beats[i].amp);
          }
        }
        samples[x] = Math.max(4, Math.min(height - 3, baselineY - yOffset * maxPeakH));
      }
    }

    function syncReadoutAndSpy(progress) {
      const sectionEls = getSections();
      let label = isResumePage ? "HEADER" : "INTRO";
      let activeId = "";

      if (sectionEls.length > 0) {
        const probeY = window.scrollY + window.innerHeight * 0.35;
        let active = sectionEls[0];
        for (let i = 0; i < sectionEls.length; i++) {
          if (sectionEls[i].offsetTop <= probeY) {
            active = sectionEls[i];
          }
        }
        if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24) {
          active = sectionEls[sectionEls.length - 1];
        }
        label = (active.dataset.hbLabel || (progress > 0.96 ? "END" : label)).toUpperCase();
        activeId = active.id || "";
      }

      const pct = Math.round(progress * 100);
      strip.setAttribute("aria-valuenow", String(pct));

      if (pct !== lastPct) {
        lastPct = pct;
        setPctText(`${String(pct).padStart(2, "0")}%`);
      }
      if (label !== lastLabel) {
        lastLabel = label;
        setSectionLabel(label);
      }
      if (!isResumePage && activeId !== lastNavId) {
        lastNavId = activeId;
        onActiveSectionChangeRef.current?.(activeId);
      }
    }

    function draw() {
      if (!width || !height || !samples.length) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const headX = Math.max(0, Math.min(width, displayProgress * width));
      const sampleIdx = Math.min(width, Math.max(0, Math.round(headX)));
      const headY = samples[sampleIdx];
      const onDark = isOverDarkSection();

      if (onDark !== lastDark) {
        lastDark = onDark;
        setIsOnDark(onDark);
      }

      const ghostColor = onDark ? COLORS.ghostDark : COLORS.ghostLight;
      const activeColor = onDark ? COLORS.activeTraceDark : COLORS.activeTrace;

      // 1. Full ghosted ECG trace floating transparently (no background fill or grid)
      ctx.beginPath();
      ctx.strokeStyle = ghostColor;
      ctx.lineWidth = 1.2;
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      ctx.moveTo(0, samples[0]);
      for (let x = 1; x <= width; x++) {
        ctx.lineTo(x, samples[x]);
      }
      ctx.stroke();

      // 2. Active crimson trace clipped cleanly to current scroll progress
      if (headX > 0.5) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, headX, height);
        ctx.clip();

        ctx.beginPath();
        ctx.strokeStyle = activeColor;
        ctx.lineWidth = 2.0;
        ctx.lineJoin = "round";
        ctx.lineCap = "round";
        ctx.moveTo(0, samples[0]);
        for (let x = 1; x <= sampleIdx; x++) {
          ctx.lineTo(x, samples[x]);
        }
        ctx.lineTo(headX, headY);
        ctx.stroke();

        const trailLen = Math.min(headX, 110);
        if (trailLen > 4 && !reducedMotion) {
          const trailGrad = ctx.createLinearGradient(headX - trailLen, 0, headX, 0);
          trailGrad.addColorStop(0, "rgba(192, 53, 43, 0)");
          trailGrad.addColorStop(0.75, onDark ? "rgba(224, 72, 61, 0.42)" : "rgba(192, 53, 43, 0.35)");
          trailGrad.addColorStop(1, onDark ? "rgba(255, 112, 99, 0.96)" : "rgba(232, 74, 62, 0.92)");
          ctx.beginPath();
          ctx.strokeStyle = trailGrad;
          ctx.lineWidth = 3.2;
          const startX = Math.max(0, Math.floor(headX - trailLen));
          ctx.moveTo(startX, samples[startX]);
          for (let x = startX + 1; x <= sampleIdx; x++) {
            ctx.lineTo(x, samples[x]);
          }
          ctx.lineTo(headX, headY);
          ctx.stroke();
        }

        ctx.restore();
      }

      // 3. Glowing stylus head
      const speedBoost = reducedMotion ? 0 : Math.min(1, velocity * 28);
      const haloRadius = 6 + speedBoost * 6;
      const haloGrad = ctx.createRadialGradient(headX, headY, 0.5, headX, headY, haloRadius);
      haloGrad.addColorStop(0, onDark ? "rgba(255, 107, 94, 0.78)" : "rgba(192, 53, 43, 0.65)");
      haloGrad.addColorStop(1, "rgba(192, 53, 43, 0)");
      ctx.beginPath();
      ctx.fillStyle = haloGrad;
      ctx.arc(headX, headY, haloRadius, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.fillStyle = activeColor;
      ctx.arc(headX, headY, 2.7 + speedBoost * 0.8, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.fillStyle = "#ffffff";
      ctx.arc(headX, headY, 1.05, 0, Math.PI * 2);
      ctx.fill();

      syncReadoutAndSpy(displayProgress);
    }

    function tick() {
      if (reducedMotion) {
        displayProgress = targetProgress;
        velocity = 0;
      } else {
        const diff = targetProgress - displayProgress;
        displayProgress += diff * 0.18;
        if (Math.abs(diff) < 0.0004) displayProgress = targetProgress;
        velocity = Math.abs(displayProgress - lastProgress);
        lastProgress = displayProgress;
      }

      draw();

      const settled = Math.abs(targetProgress - displayProgress) < 0.0005 && velocity < 0.0002;
      if (!settled) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    function scheduleRender() {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function onScroll() {
      targetProgress = computeScrollProgress();
      setIsScrolling(true);
      window.clearTimeout(scrollIdleTimer);
      scrollIdleTimer = window.setTimeout(() => setIsScrolling(false), 650);
      scheduleRender();
    }

    function scrubToClientX(clientX) {
      const rect = strip.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
      window.scrollTo({ top: ratio * getMaxScroll(), behavior: "auto" });
    }

    function onPointerDown(e) {
      isDragging = true;
      strip.setPointerCapture(e.pointerId);
      scrubToClientX(e.clientX);
    }

    function onPointerMove(e) {
      const rect = strip.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      if (tooltipRef.current) {
        const clampedX = Math.max(32, Math.min(rect.width - 32, e.clientX - rect.left));
        tooltipRef.current.style.left = `${clampedX}px`;
        tooltipRef.current.textContent = `${Math.round(ratio * 100)}%`;
        tooltipRef.current.classList.add("is-visible");
      }
      if (isDragging) scrubToClientX(e.clientX);
    }

    function onPointerUp() {
      isDragging = false;
    }

    function onPointerLeave() {
      isDragging = false;
      tooltipRef.current?.classList.remove("is-visible");
    }

    let resizeTimer = null;
    function onResize() {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        rebuildWaveform();
        targetProgress = computeScrollProgress();
        displayProgress = targetProgress;
        draw();
      }, 60);
    }

    // Wait one paint after route mount so section offsets are measured accurately
    const initTimer = window.setTimeout(() => {
      rebuildWaveform();
      targetProgress = computeScrollProgress();
      displayProgress = targetProgress;
      draw();
    }, 30);

    rebuildWaveform();
    targetProgress = computeScrollProgress();
    displayProgress = targetProgress;
    draw();

    strip.addEventListener("pointerdown", onPointerDown);
    strip.addEventListener("pointermove", onPointerMove);
    strip.addEventListener("pointerup", onPointerUp);
    strip.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.clearTimeout(initTimer);
      window.clearTimeout(resizeTimer);
      window.clearTimeout(scrollIdleTimer);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      strip.removeEventListener("pointerdown", onPointerDown);
      strip.removeEventListener("pointermove", onPointerMove);
      strip.removeEventListener("pointerup", onPointerUp);
      strip.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
    };
  }, [routeKey, isResumePage]);

  return (
    <div
      ref={stripRef}
      className={`heartbeat-strip${isOnDark ? " is-on-dark" : ""}`}
      role="progressbar"
      aria-label={isResumePage ? "Resume scroll progress" : "Page scroll progress"}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
    >
      <canvas ref={canvasRef} className="heartbeat-canvas" aria-hidden="true" />
      <div
        ref={readoutRef}
        className={`heartbeat-readout${isScrolling ? " is-scrolling" : ""}`}
        aria-hidden="true"
      >
        <span className="hb-label">{sectionLabel}</span>
        <span className="hb-pct">{pctText}</span>
      </div>
      <div ref={tooltipRef} className="heartbeat-tooltip" aria-hidden="true">
        0%
      </div>
    </div>
  );
}
