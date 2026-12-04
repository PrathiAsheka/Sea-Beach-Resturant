/* 360° tour: Pannellum loads from a CDN only when the section is near. */
import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import { REDUCED } from "../lib/motion";

const SCENES = {
  palm: { label: "Palm Beach", panorama: "/assets/360/palm-beach.jpg", yaw: 160 },
  golden: { label: "Golden Hour", panorama: "/assets/360/golden-hour.jpg", yaw: 0 },
  cove: { label: "Hidden Cove", panorama: "/assets/360/hidden-cove.jpg", yaw: 20 },
};
const BASE = "https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/";

let loading = null;
function loadPannellum() {
  if (window.pannellum) return Promise.resolve();
  if (loading) return loading;
  const add = (tag, attrs) => new Promise((resolve, reject) => {
    const el = Object.assign(document.createElement(tag), attrs, { onload: resolve, onerror: reject });
    document.head.append(el);
  });
  loading = Promise.all([
    add("link", { rel: "stylesheet", href: BASE + "pannellum.css" }),
    add("script", { src: BASE + "pannellum.js" }),
  ]);
  return loading;
}

export default function Pano() {
  const el = useRef(null);
  const viewer = useRef(null);
  const [scene, setScene] = useState("palm");
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    const io = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      try {
        await loadPannellum();
        if (!alive) return;
        const scenes = {};
        for (const [id, s] of Object.entries(SCENES))
          scenes[id] = { type: "equirectangular", panorama: s.panorama, yaw: s.yaw, pitch: -4, hfov: 105 };
        viewer.current = window.pannellum.viewer(el.current, {
          default: {
            firstScene: "palm", sceneFadeDuration: 900, autoLoad: true,
            autoRotate: REDUCED ? 0 : -2.5, autoRotateInactivityDelay: 4000,
            mouseZoom: false, showFullscreenCtrl: true, compass: false, keyboardZoom: false,
          },
          scenes,
        });
      } catch {
        if (alive) setFailed(true);
      }
    }, { rootMargin: "400px" });
    io.observe(el.current);
    return () => { alive = false; io.disconnect(); viewer.current?.destroy?.(); viewer.current = null; };
  }, []);

  const pick = id => { setScene(id); viewer.current?.loadScene(id); };

  return (
    <div className="pano-wrap reveal" style={{ backgroundImage: `url("${SCENES[scene].panorama}")` }}>
      <div ref={el} className="pano" tabIndex={0} role="application"
           aria-label="360 degree view of the beach. Use the arrow keys to look around." data-cursor-label="Drag" />
      {failed && <p style={{ color: "#fff", padding: 20, background: "rgba(12,26,37,.6)", position: "relative" }}>The 360° viewer could not load. Showing a still image instead.</p>}
      <div className="pano-badge" aria-hidden="true"><Icon name="rotate" />360° · Drag to explore</div>
      <div className="pano-scenes" role="group" aria-label="Choose a view">
        {Object.entries(SCENES).map(([id, s]) => (
          <button key={id} type="button" aria-pressed={scene === id} onClick={() => pick(id)}>{s.label}</button>
        ))}
      </div>
    </div>
  );
}
