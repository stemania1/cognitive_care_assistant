"use client";

import { useEffect, useRef, useState } from "react";

const MODEL_URL = "/models/CCA_MyoWare_Cover_v1.stl";
const FALLBACK_SRC = "/models/hardware/myoware-front.png";
const LOGO_SRC = "/icons/cca-ios-app-icon.png";

type ViewerStatus = "idle" | "loading" | "ready" | "fallback";

export function MyoWareShowcase() {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<ViewerStatus>("idle");
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setInView(true);
      },
      { rootMargin: "160px" },
    );
    observer.observe(host);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const canvasHost = canvasHostRef.current;
    if (!canvasHost) return;

    let disposed = false;
    let cleanup: (() => void) | undefined;
    setStatus("loading");

    (async () => {
      try {
        const THREE = await import("three");
        const { STLLoader } = await import("three/examples/jsm/loaders/STLLoader.js");
        if (disposed || !canvasHostRef.current) return;

        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const scene = new THREE.Scene();
        scene.background = new THREE.Color("#eef3f9");

        const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
        const defaultCam = new THREE.Vector3(2.35, 1.55, 2.55);
        camera.position.copy(defaultCam);
        camera.lookAt(0, 0.15, 0);

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        canvasHost.appendChild(renderer.domElement);
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        renderer.domElement.style.display = "block";
        renderer.domElement.style.touchAction = "none";
        renderer.domElement.setAttribute("role", "img");
        renderer.domElement.setAttribute(
          "aria-label",
          "Interactive 3D prototype enclosure concept. Drag to explore in 3D.",
        );

        const hemi = new THREE.HemisphereLight(0xf8fbff, 0x8aa0b8, 0.85);
        scene.add(hemi);
        const key = new THREE.DirectionalLight(0xffffff, 1.35);
        key.position.set(3.2, 5.4, 2.6);
        key.castShadow = true;
        key.shadow.mapSize.set(1024, 1024);
        key.shadow.camera.near = 0.5;
        key.shadow.camera.far = 18;
        key.shadow.camera.left = -4;
        key.shadow.camera.right = 4;
        key.shadow.camera.top = 4;
        key.shadow.camera.bottom = -4;
        scene.add(key);
        const fill = new THREE.DirectionalLight(0x93c5fd, 0.45);
        fill.position.set(-3.4, 2.2, -1.8);
        scene.add(fill);
        const rim = new THREE.PointLight(0x67e8f9, 0.35, 12);
        rim.position.set(0, 1.6, 2.2);
        scene.add(rim);

        const ground = new THREE.Mesh(
          new THREE.CircleGeometry(3.4, 64),
          new THREE.MeshStandardMaterial({ color: "#e8eef6", roughness: 0.92, metalness: 0.02 }),
        );
        ground.rotation.x = -Math.PI / 2;
        ground.position.y = -0.72;
        ground.receiveShadow = true;
        scene.add(ground);

        const loader = new STLLoader();
        const geometry = await loader.loadAsync(MODEL_URL);
        if (disposed) {
          geometry.dispose();
          renderer.dispose();
          return;
        }
        geometry.computeVertexNormals();
        geometry.center();

        const material = new THREE.MeshStandardMaterial({
          color: "#141414",
          roughness: 0.78,
          metalness: 0.08,
        });
        const mesh = new THREE.Mesh(geometry, material);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        // OpenSCAD Z-up: rotate so the lid faces +Y in the Y-up scene.
        mesh.rotation.x = Math.PI / 2;

        const group = new THREE.Group();
        group.add(mesh);

        const box = new THREE.Box3().setFromObject(mesh);
        const size = box.getSize(new THREE.Vector3());
        const scale = 1.85 / Math.max(size.x, size.y, size.z);
        group.scale.setScalar(scale);
        scene.add(group);

        const logoTex = await new THREE.TextureLoader().loadAsync(LOGO_SRC);
        logoTex.colorSpace = THREE.SRGBColorSpace;
        const logo = new THREE.Mesh(
          new THREE.PlaneGeometry(18, 18),
          new THREE.MeshBasicMaterial({
            map: logoTex,
            transparent: true,
            depthWrite: false,
          }),
        );
        logo.rotation.x = -Math.PI / 2;
        logo.position.set(-14, 7.7, 0);
        group.add(logo);

        const defaultRot = { x: 0.55, y: 0.9 + Math.PI };
        group.rotation.set(defaultRot.x, defaultRot.y, 0);

        let dragging = false;
        let hovering = false;
        let lastX = 0;
        let lastY = 0;
        let targetX = defaultRot.x;
        let targetY = defaultRot.y;
        let frame = 0;

        const resize = () => {
          const w = canvasHost.clientWidth || 640;
          const h = canvasHost.clientHeight || 420;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h, false);
        };
        resize();
        const ro = new ResizeObserver(resize);
        ro.observe(canvasHost);

        const onPointerDown = (event: PointerEvent) => {
          dragging = true;
          lastX = event.clientX;
          lastY = event.clientY;
          renderer.domElement.setPointerCapture(event.pointerId);
        };
        const onPointerMove = (event: PointerEvent) => {
          const rect = renderer.domElement.getBoundingClientRect();
          if (dragging) {
            const dx = event.clientX - lastX;
            const dy = event.clientY - lastY;
            lastX = event.clientX;
            lastY = event.clientY;
            targetY += dx * 0.01;
            targetX += dy * 0.01;
            targetX = Math.max(-1.15, Math.min(1.15, targetX));
            return;
          }
          if (!hovering || reducedMotion || event.pointerType !== "mouse") return;
          const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
          const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
          targetY = defaultRot.y + nx * 0.55;
          targetX = defaultRot.x + ny * 0.28;
        };
        const onPointerUp = (event: PointerEvent) => {
          dragging = false;
          try {
            renderer.domElement.releasePointerCapture(event.pointerId);
          } catch {
            /* already released */
          }
        };
        const onEnter = () => {
          hovering = true;
        };
        const onLeave = () => {
          hovering = false;
          dragging = false;
          targetX = defaultRot.x;
          targetY = defaultRot.y;
        };

        renderer.domElement.addEventListener("pointerdown", onPointerDown);
        renderer.domElement.addEventListener("pointermove", onPointerMove);
        renderer.domElement.addEventListener("pointerup", onPointerUp);
        renderer.domElement.addEventListener("pointercancel", onPointerUp);
        renderer.domElement.addEventListener("pointerenter", onEnter);
        renderer.domElement.addEventListener("pointerleave", onLeave);

        const tick = () => {
          const ease = reducedMotion ? 1 : 0.12;
          group.rotation.x += (targetX - group.rotation.x) * ease;
          group.rotation.y += (targetY - group.rotation.y) * ease;
          renderer.render(scene, camera);
          frame = requestAnimationFrame(tick);
        };
        tick();
        setStatus("ready");

        cleanup = () => {
          cancelAnimationFrame(frame);
          ro.disconnect();
          renderer.domElement.removeEventListener("pointerdown", onPointerDown);
          renderer.domElement.removeEventListener("pointermove", onPointerMove);
          renderer.domElement.removeEventListener("pointerup", onPointerUp);
          renderer.domElement.removeEventListener("pointercancel", onPointerUp);
          renderer.domElement.removeEventListener("pointerenter", onEnter);
          renderer.domElement.removeEventListener("pointerleave", onLeave);
          geometry.dispose();
          material.dispose();
          logoTex.dispose();
          renderer.dispose();
          renderer.domElement.remove();
        };
      } catch {
        if (!disposed) setStatus("fallback");
      }
    })();

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, [inView]);

  return (
    <div ref={hostRef} className="cca-card overflow-hidden">
      <div className="relative h-[280px] bg-[#eef3f9] sm:h-[420px] lg:h-[480px]">
        {(status !== "ready") && (
          <img
            src={FALLBACK_SRC}
            alt="MyoWare muscle sensor board, shown as a static fallback while the 3D enclosure model loads"
            className="cca-photo absolute inset-0 h-full w-full object-contain p-4"
          />
        )}
        <div
          ref={canvasHostRef}
          className={`absolute inset-0 ${status === "ready" ? "opacity-100" : "opacity-0"}`}
        />
        {status === "loading" && (
          <p className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-white/90 px-3 py-1 text-sm text-slate-700">
            Loading 3D prototype…
          </p>
        )}
      </div>
      <div className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-medium text-slate-700">Drag to explore in 3D.</p>
        <p className="text-sm text-slate-500">Prototype enclosure concept, not a finalized commercial product.</p>
      </div>
    </div>
  );
}
