// Trình xem cấu trúc phân tử 3D (Ball-and-stick) cho Chương 1: Ester – Lipid
import * as THREE from 'three';
import { MOLECULES, ATOM_COLORS, ATOM_RADIUS } from './chemistry.js';

export class MoleculeViewer {
  constructor(canvas, listEl, infoEls) {
    this.canvas = canvas;
    this.listEl = listEl;
    this.infoEls = infoEls;
    this.active = false;
    this.rafId = null;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(42, 1.5, 0.1, 100);
    this.camera.position.set(0, 0.4, 8.8);

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const ambient = new THREE.AmbientLight(0xffffff, 0.72);
    this.scene.add(ambient);
    const key = new THREE.DirectionalLight(0xffffff, 1.4);
    key.position.set(6, 7, 8);
    this.scene.add(key);
    const rim = new THREE.DirectionalLight(0x38bdf8, 0.65);
    rim.position.set(-6, -3, -4);
    this.scene.add(rim);

    this.molGroup = new THREE.Group();
    this.scene.add(this.molGroup);

    this.isDragging = false;
    this.lastPt = { x: 0, y: 0 };
    this.rotVel = { x: 0, y: 0.45 };

    this._bindEvents();
    this._renderList();
    this.selectMolecule(MOLECULES[0].id);
  }

  _bindEvents() {
    this.canvas.addEventListener('pointerdown', (e) => {
      this.isDragging = true;
      this.lastPt = { x: e.clientX, y: e.clientY };
      this.canvas.setPointerCapture(e.pointerId);
    });
    this.canvas.addEventListener('pointermove', (e) => {
      if (!this.isDragging) return;
      const dx = e.clientX - this.lastPt.x;
      const dy = e.clientY - this.lastPt.y;
      this.lastPt = { x: e.clientX, y: e.clientY };
      this.molGroup.rotation.y += dx * 0.011;
      this.molGroup.rotation.x += dy * 0.011;
      this.rotVel.y = dx * 0.02;
    });
    const end = () => {
      this.isDragging = false;
    };
    this.canvas.addEventListener('pointerup', end);
    this.canvas.addEventListener('pointercancel', end);
  }

  _renderList() {
    this.listEl.innerHTML = '';
    for (const mol of MOLECULES) {
      const btn = document.createElement('button');
      btn.className = 'mol-item';
      btn.dataset.id = mol.id;
      btn.innerHTML = `<strong>${mol.name}</strong><span>${mol.formula}</span>`;
      btn.addEventListener('click', () => this.selectMolecule(mol.id));
      this.listEl.appendChild(btn);
    }
  }

  selectMolecule(id) {
    const mol = MOLECULES.find((m) => m.id === id) || MOLECULES[0];
    this.listEl.querySelectorAll('.mol-item').forEach((el) => {
      el.classList.toggle('active', el.dataset.id === mol.id);
    });

    this.infoEls.name.textContent = mol.name;
    this.infoEls.formula.textContent = mol.formula;
    this.infoEls.desc.textContent = mol.desc;

    // Clear old meshes
    while (this.molGroup.children.length > 0) {
      const child = this.molGroup.children.pop();
      if (child.geometry) child.geometry.dispose();
      if (child.material) child.material.dispose();
    }

    // Center atoms
    const box = new THREE.Box3();
    const sphereGeo = new THREE.SphereGeometry(1, 22, 22);
    const bondGeo = new THREE.CylinderGeometry(0.075, 0.075, 1, 10);
    const bondMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.35, metalness: 0.25 });

    const points = mol.atoms.map((a) => new THREE.Vector3(...a.pos));
    points.forEach((p) => box.expandByPoint(p));
    const center = new THREE.Vector3();
    box.getCenter(center);
    points.forEach((p) => p.sub(center));

    mol.atoms.forEach((atom, i) => {
      const mat = new THREE.MeshPhysicalMaterial({
        color: ATOM_COLORS[atom.el] ?? 0x94a3b8,
        roughness: 0.22,
        metalness: 0.1,
        clearcoat: 0.9,
      });
      const mesh = new THREE.Mesh(sphereGeo.clone(), mat);
      mesh.scale.setScalar(ATOM_RADIUS[atom.el] ?? 0.28);
      mesh.position.copy(points[i]);
      this.molGroup.add(mesh);
    });

    const up = new THREE.Vector3(0, 1, 0);
    mol.bonds.forEach(([aIdx, bIdx, order]) => {
      const a = points[aIdx];
      const b = points[bIdx];
      const dir = new THREE.Vector3().subVectors(b, a);
      const len = dir.length();
      const mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5);
      const quat = new THREE.Quaternion().setFromUnitVectors(up, dir.clone().normalize());

      if (order === 2) {
        const perp = new THREE.Vector3(-dir.y, dir.x, 0).normalize().multiplyScalar(0.09);
        for (const sign of [-1, 1]) {
          const bond = new THREE.Mesh(bondGeo.clone(), bondMat.clone());
          bond.scale.set(0.75, len, 0.75);
          bond.position.copy(mid).addScaledVector(perp, sign);
          bond.quaternion.copy(quat);
          this.molGroup.add(bond);
        }
      } else {
        const bond = new THREE.Mesh(bondGeo.clone(), bondMat.clone());
        bond.scale.set(1, len, 1);
        bond.position.copy(mid);
        bond.quaternion.copy(quat);
        this.molGroup.add(bond);
      }
    });

    this.molGroup.rotation.set(0.18, -0.25, 0);
  }

  resize() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    this.camera.aspect = rect.width / rect.height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(rect.width, rect.height, false);
  }

  start() {
    this.active = true;
    this.resize();
    let last = performance.now();
    const tick = (now) => {
      if (!this.active) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!this.isDragging) {
        this.molGroup.rotation.y += 0.42 * dt;
      }
      this.renderer.render(this.scene, this.camera);
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  stop() {
    this.active = false;
    if (this.rafId) cancelAnimationFrame(this.rafId);
  }
}
