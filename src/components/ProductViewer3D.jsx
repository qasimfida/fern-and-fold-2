import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

// Renders the product photo mapped onto the front face of a thin 3D card,
// with fabric-toned material on the back/edges (we only have one photo per
// product, not a scanned model, so this is a rotatable "swatch card" rather
// than a true multi-angle garment scan). Auto-rotates; drag to spin, scroll
// to zoom.
export default function ProductViewer3D({ image, fabricColor = '#E8E0D2' }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth;
    const height = mount.clientHeight;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
    camera.position.set(0, 0, 4.4);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enablePan = false;
    controls.minDistance = 2.6;
    controls.maxDistance = 6;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 2.4;

    const ambient = new THREE.AmbientLight(0xffffff, 1.0);
    const key = new THREE.DirectionalLight(0xffffff, 0.7);
    key.position.set(3, 4, 5);
    const fill = new THREE.DirectionalLight(0xffffff, 0.3);
    fill.position.set(-4, -2, 2);
    scene.add(ambient, key, fill);

    const group = new THREE.Group();
    scene.add(group);

    let cardMesh = null;
    let disposed = false;

    const loader = new THREE.TextureLoader();
    loader.load(
      image,
      (texture) => {
        if (disposed) return;
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.needsUpdate = true;

        const frontMat = new THREE.MeshStandardMaterial({ map: texture, roughness: 0.75 });
        const plainMat = new THREE.MeshStandardMaterial({ color: fabricColor, roughness: 0.9 });
        const edgeMat = new THREE.MeshStandardMaterial({ color: 0x211f1c, roughness: 0.8 });

        const geometry = new THREE.BoxGeometry(2.1, 2.66, 0.05);
        // BoxGeometry face material order: +x, -x, +y, -y, +z (front), -z (back)
        const materials = [edgeMat, edgeMat, edgeMat, edgeMat, frontMat, plainMat];
        cardMesh = new THREE.Mesh(geometry, materials);
        group.add(cardMesh);
      },
      undefined,
      (err) => {
        // texture failed to load — show a plain fabric-colored card instead of nothing
        console.error('ProductViewer3D: texture failed to load', err);
        if (disposed) return;
        const geometry = new THREE.BoxGeometry(2.1, 2.66, 0.05);
        const mat = new THREE.MeshStandardMaterial({ color: fabricColor, roughness: 0.9 });
        cardMesh = new THREE.Mesh(geometry, mat);
        group.add(cardMesh);
      }
    );

    let frameId;
    const animate = () => {
      controls.update();
      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      if (!mount) return;
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      controls.dispose();
      renderer.dispose();
      group.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => {
            if (m.map) m.map.dispose();
            m.dispose();
          });
        }
      });
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [image, fabricColor]);

  return (
    <div className="relative w-full h-full min-h-[380px]">
      <div ref={mountRef} className="w-full h-full min-h-[380px] cursor-grab active:cursor-grabbing" />
      <p className="absolute bottom-3.5 left-1/2 -translate-x-1/2 m-0 text-[11px] tracking-wide text-ink-soft bg-bone/85 py-1 px-3 rounded-full pointer-events-none">
        Drag to rotate · Scroll to zoom
      </p>
    </div>
  );
}
