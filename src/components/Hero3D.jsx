import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useMotion } from "../motion";

const PALETTE = [0xf2efe8, 0xcbb48a, 0xb8b8bc, 0xf2efe8];

export default function Hero3D() {
  const mount = useRef(null);
  const { motion } = useMotion();

  useEffect(() => {
    const host = mount.current;
    if (!host) return undefined;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0a0b, 0.06);
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0.2, 8.4);

    scene.add(new THREE.AmbientLight(0xffffff, 0.35));
    const keyLight = new THREE.PointLight(0xfff4e0, 46, 30);
    keyLight.position.set(4, 3, 5);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0xcbb48a, 26, 30);
    rimLight.position.set(-5, -2, 3);
    scene.add(rimLight);

    const world = new THREE.Group();
    scene.add(world);

    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.15, 1),
      new THREE.MeshStandardMaterial({ color: 0x2a2a2e, emissive: 0x0d0d0f, roughness: 0.35, metalness: 0.85, flatShading: true }),
    );
    world.add(core);

    const shell = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.62, 2),
      new THREE.MeshBasicMaterial({ color: 0xf2efe8, wireframe: true, transparent: true, opacity: 0.14 }),
    );
    world.add(shell);

    const glow = new THREE.Mesh(
      new THREE.SphereGeometry(1.9, 32, 32),
      new THREE.MeshBasicMaterial({ color: 0xcbb48a, transparent: true, opacity: 0.035, blending: THREE.AdditiveBlending, depthWrite: false }),
    );
    world.add(glow);

    const rings = [];
    [[2.5, 0.35, 0.1], [3.15, -0.5, 0.6], [3.8, 0.2, -0.7]].forEach(([radius, tx, tz], index) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(radius, 0.008, 8, 200),
        new THREE.MeshBasicMaterial({ color: PALETTE[index], transparent: true, opacity: 0.22 }),
      );
      ring.rotation.set(Math.PI / 2 + tx, 0, tz);
      world.add(ring);
      rings.push(ring);
    });

    const pods = [];
    const podGeometry = new THREE.SphereGeometry(0.065, 16, 16);
    for (let i = 0; i < 18; i += 1) {
      const ringIndex = i % 3;
      const color = PALETTE[i % PALETTE.length];
      const pod = new THREE.Mesh(podGeometry, new THREE.MeshBasicMaterial({ color }));
      const halo = new THREE.Mesh(
        new THREE.SphereGeometry(0.16, 16, 16),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.08, blending: THREE.AdditiveBlending, depthWrite: false }),
      );
      pod.add(halo);
      world.add(pod);
      pods.push({ mesh: pod, ring: rings[ringIndex], radius: [2.5, 3.15, 3.8][ringIndex], angle: (i / 18) * Math.PI * 2 * 3, speed: 0.18 + ringIndex * -0.05 + (i % 4) * 0.03 });
    }

    const linkPositions = new Float32Array(pods.length * 6);
    const linkGeometry = new THREE.BufferGeometry();
    linkGeometry.setAttribute("position", new THREE.BufferAttribute(linkPositions, 3));
    const links = new THREE.LineSegments(
      linkGeometry,
      new THREE.LineBasicMaterial({ color: 0xf2efe8, transparent: true, opacity: 0.08, blending: THREE.AdditiveBlending }),
    );
    world.add(links);

    const starCount = 900;
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    const tmp = new THREE.Color();
    for (let i = 0; i < starCount; i += 1) {
      const r = 5 + Math.random() * 14;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.6;
      starPositions[i * 3 + 2] = r * Math.cos(phi) - 4;
      tmp.setHex(PALETTE[i % PALETTE.length]).lerp(new THREE.Color(0xffffff), 0.45);
      starColors.set([tmp.r, tmp.g, tmp.b], i * 3);
    }
    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    starGeometry.setAttribute("color", new THREE.BufferAttribute(starColors, 3));
    const stars = new THREE.Points(
      starGeometry,
      new THREE.PointsMaterial({ size: 0.028, vertexColors: true, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }),
    );
    scene.add(stars);

    const pointer = { x: 0, y: 0 };
    const vec = new THREE.Vector3();
    const clock = new THREE.Clock();
    let frameId = 0;
    let visible = true;

    function resize() {
      const { clientWidth, clientHeight } = host;
      renderer.setSize(clientWidth, clientHeight, false);
      camera.aspect = clientWidth / Math.max(1, clientHeight);
      camera.position.z = camera.aspect < 0.9 ? 10.5 : 8.4;
      world.position.x = camera.aspect > 1.25 ? 2.9 : camera.aspect > 0.9 ? 1.6 : 0;
      stars.position.x = world.position.x * 0.4;
      camera.updateProjectionMatrix();
    }

    function place(t) {
      pods.forEach((pod, i) => {
        const angle = pod.angle + t * pod.speed;
        vec.set(Math.cos(angle) * pod.radius, Math.sin(angle) * pod.radius, 0);
        vec.applyEuler(pod.ring.rotation);
        pod.mesh.position.copy(vec);
        linkPositions.set([0, 0, 0, vec.x, vec.y, vec.z], i * 6);
      });
      linkGeometry.attributes.position.needsUpdate = true;
    }

    function render() {
      const t = clock.getElapsedTime();
      place(t);
      core.rotation.set(t * 0.25, t * 0.35, 0);
      shell.rotation.set(-t * 0.12, t * 0.18, 0);
      glow.scale.setScalar(1 + Math.sin(t * 1.6) * 0.05);
      rings.forEach((ring, i) => { ring.rotation.z += 0.0015 * (i % 2 ? -1 : 1); });
      stars.rotation.y = t * 0.02;
      const scroll = Math.min(window.scrollY / window.innerHeight, 1.2);
      world.rotation.y += ((pointer.x * 0.5 + scroll * 0.8) - world.rotation.y) * 0.05;
      world.rotation.x += ((pointer.y * 0.3 + scroll * 0.25) - world.rotation.x) * 0.05;
      camera.position.x += (pointer.x * 0.6 - camera.position.x) * 0.04;
      camera.lookAt(world.position.x * 0.35, 0, 0);
      renderer.render(scene, camera);
    }

    function loop() {
      if (!visible) {
        frameId = 0;
        return;
      }
      render();
      frameId = window.requestAnimationFrame(loop);
    }

    function start() {
      if (motion && visible && !frameId) frameId = window.requestAnimationFrame(loop);
    }

    function onPointer(event) {
      pointer.x = event.clientX / window.innerWidth - 0.5;
      pointer.y = event.clientY / window.innerHeight - 0.5;
    }

    function onVisibility() {
      visible = !document.hidden;
      start();
    }

    resize();
    place(0);
    render();
    start();

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (!motion) render();
    });
    resizeObserver.observe(host);
    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && !document.hidden;
      start();
    });
    viewObserver.observe(host);
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      visible = false;
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      viewObserver.disconnect();
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVisibility);
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) object.material.dispose();
      });
      renderer.dispose();
      host.removeChild(renderer.domElement);
    };
  }, [motion]);

  return <div ref={mount} className="hero-3d" aria-hidden="true" />;
}
