"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeHero() {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 100);
    camera.position.set(0, 0.4, 8.4);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
    renderer.setSize(host.clientWidth, host.clientHeight);
    host.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const nodeMaterial = new THREE.MeshStandardMaterial({
      color: 0xffc801,
      roughness: 0.42,
      metalness: 0.18
    });
    const accentMaterial = new THREE.MeshStandardMaterial({
      color: 0xff9932,
      roughness: 0.32,
      metalness: 0.22
    });
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0xf1f6f4,
      transparent: true,
      opacity: 0.38
    });

    const points = [
      [-2.9, 1.7, 0],
      [-0.7, 2.25, -0.4],
      [1.75, 1.55, 0.2],
      [2.9, -0.35, -0.25],
      [0.45, -1.65, 0.35],
      [-2.25, -1.05, -0.15],
      [-0.15, 0.12, 0.55]
    ];

    const geometry = new THREE.IcosahedronGeometry(0.24, 2);
    points.forEach((point, index) => {
      const mesh = new THREE.Mesh(geometry, index % 3 === 0 ? accentMaterial : nodeMaterial);
      mesh.position.set(...point);
      mesh.userData.phase = index * 0.7;
      group.add(mesh);
    });

    const linePoints = [];
    points.forEach((point, index) => {
      linePoints.push(new THREE.Vector3(...point));
      linePoints.push(new THREE.Vector3(...points[(index + 2) % points.length]));
    });
    const lineGeometry = new THREE.BufferGeometry().setFromPoints(linePoints);
    group.add(new THREE.LineSegments(lineGeometry, lineMaterial));

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.7, 0.012, 12, 140),
      new THREE.MeshBasicMaterial({ color: 0xd9e8e2, transparent: true, opacity: 0.24 })
    );
    ring.rotation.x = Math.PI / 2.8;
    group.add(ring);

    scene.add(new THREE.AmbientLight(0xf1f6f4, 1.4));
    const light = new THREE.PointLight(0xffc801, 34, 14);
    light.position.set(1.6, 3, 4);
    scene.add(light);

    let frameId = 0;
    const clock = new THREE.Clock();

    const resize = () => {
      const width = host.clientWidth || 1;
      const height = host.clientHeight || 1;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    const animate = () => {
      const time = clock.getElapsedTime();
      group.rotation.y = time * 0.16;
      group.rotation.x = Math.sin(time * 0.36) * 0.08;
      ring.rotation.z = time * 0.18;
      group.children.forEach((child) => {
        if (child.isMesh && child.geometry.type === "IcosahedronGeometry") {
          child.position.y += Math.sin(time + child.userData.phase) * 0.0009;
        }
      });
      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };

    resize();
    animate();
    const observer = new ResizeObserver(resize);
    observer.observe(host);

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      host.removeChild(renderer.domElement);
      lineGeometry.dispose();
      geometry.dispose();
      ring.geometry.dispose();
      nodeMaterial.dispose();
      accentMaterial.dispose();
      lineMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={hostRef} className="three-canvas" aria-hidden="true" />;
}
