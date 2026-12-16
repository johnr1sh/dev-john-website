"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !coarse, powerPreference: "low-power" });
    } catch {
      host.classList.add("webgl-fallback");
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(0, 0, 8);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, coarse ? 1.35 : 1.8));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    host.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const geometry = new THREE.TorusKnotGeometry(1.28, 0.34, 240, 32, 2, 5);
    const material = new THREE.MeshPhysicalMaterial({
      color: 0xc5f36b,
      metalness: 0.72,
      roughness: 0.22,
      clearcoat: 1,
      clearcoatRoughness: 0.12
    });
    const object = new THREE.Mesh(geometry, material);
    group.add(object);

    const wire = new THREE.Mesh(
      new THREE.TorusKnotGeometry(1.31, 0.018, 180, 8, 2, 5),
      new THREE.MeshBasicMaterial({ color: 0xf3f2e9, wireframe: false, transparent: true, opacity: 0.5 })
    );
    group.add(wire);

    scene.add(new THREE.AmbientLight(0xffffff, 1.1));
    const key = new THREE.PointLight(0xe6ffb5, 85, 20);
    key.position.set(3, 4, 5);
    scene.add(key);
    const rim = new THREE.PointLight(0x728cfa, 65, 18);
    rim.position.set(-4, -2, 2);
    scene.add(rim);
    const warm = new THREE.PointLight(0xff7c43, 35, 14);
    warm.position.set(1, -4, -3);
    scene.add(warm);

    const resize = () => {
      const width = Math.max(host.clientWidth, 1);
      const height = Math.max(host.clientHeight, 1);
      camera.aspect = width / height;
      camera.position.z = width < 600 ? 9.2 : 8;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(host);

    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    const onPointer = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.5;
      pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.35;
    };
    if (!coarse && !reduced) host.addEventListener("pointermove", onPointer);

    const tick = () => {
      frame = requestAnimationFrame(tick);
      if (!reduced) {
        targetX += (pointerY - targetX) * 0.035;
        targetY += (pointerX - targetY) * 0.035;
        group.rotation.x += (targetX - group.rotation.x) * 0.025;
        group.rotation.y += 0.0025 + (targetY - group.rotation.y) * 0.025;
        object.rotation.z = Math.sin(performance.now() * 0.00035) * 0.08;
      }
      renderer.render(scene, camera);
    };
    tick();

    const context = gsap.context(() => {
      if (!reduced) {
        gsap.to(group.rotation, {
          z: Math.PI * 0.8,
          x: 0.45,
          ease: "none",
          scrollTrigger: {
            trigger: host.closest(".hero") || host,
            start: "top top",
            end: "bottom top",
            scrub: 1.5
          }
        });
      }
    }, host);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      host.removeEventListener("pointermove", onPointer);
      context.revert();
      geometry.dispose();
      material.dispose();
      wire.geometry.dispose();
      (wire.material as THREE.Material).dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div className="experience" ref={hostRef} aria-hidden="true"><div className="experience-fallback"><span>DJ</span></div></div>;
}