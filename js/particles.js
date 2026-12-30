// Hệ thống hạt 3D cho dòng rót chất lỏng, bọt sôi, hơi hương ester và tia sáng hoàn thành phản ứng
import * as THREE from 'three';

export class LabParticles {
  constructor(scene) {
    this.scene = scene;
    this.drops = [];
    this.bubbles = [];
    this.vapors = [];
    this.sparkles = [];

    this._dropGeo = new THREE.SphereGeometry(0.052, 8, 8);
    this._bubbleGeo = new THREE.SphereGeometry(0.042, 8, 8);
    this._vaporGeo = new THREE.SphereGeometry(0.11, 8, 8);
    this._sparkGeo = new THREE.OctahedronGeometry(0.055, 0);

    this.group = new THREE.Group();
    scene.add(this.group);

    this._bubbleMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.62,
    });
    this._vaporMat = new THREE.MeshBasicMaterial({
      color: 0xdcf7ff,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
    });
    this._sparkMat = new THREE.MeshBasicMaterial({
      color: 0x34d399,
      transparent: true,
      opacity: 0.9,
    });

    this._colorMatCache = new Map();
  }

  _getDropMat(hex) {
    if (!this._colorMatCache.has(hex)) {
      this._colorMatCache.set(
        hex,
        new THREE.MeshPhysicalMaterial({
          color: new THREE.Color(hex),
          roughness: 0.12,
          metalness: 0,
          transparent: true,
          opacity: 0.88,
          clearcoat: 1,
        })
      );
    }
    return this._colorMatCache.get(hex);
  }

  emitPourStream(origin, targetY, colorHex, count = 3) {
    const mat = this._getDropMat(colorHex);
    for (let i = 0; i < count; i++) {
      const mesh = new THREE.Mesh(this._dropGeo, mat);
      mesh.position.copy(origin);
      mesh.position.x += (Math.random() - 0.5) * 0.05;
      mesh.position.z += (Math.random() - 0.5) * 0.05;
      const scale = 0.72 + Math.random() * 0.56;
      mesh.scale.setScalar(scale);
      this.group.add(mesh);
      this.drops.push({
        mesh,
        vel: new THREE.Vector3(
          (Math.random() - 0.5) * 0.22,
          -0.6 - Math.random() * 0.8,
          (Math.random() - 0.5) * 0.22
        ),
        targetY,
        life: 0,
        maxLife: 1.4,
      });
    }
  }

  emitBubble(centerX, baseY, surfaceY, radius) {
    if (this.bubbles.length > 52) return;
    const mesh = new THREE.Mesh(this._bubbleGeo, this._bubbleMat);
    const angle = Math.random() * Math.PI * 2;
    const r = Math.random() * radius * 0.82;
    mesh.position.set(centerX + Math.cos(angle) * r, baseY + Math.random() * 0.15, Math.sin(angle) * r);
    const s = 0.55 + Math.random() * 1.1;
    mesh.scale.setScalar(s);
    this.group.add(mesh);
    this.bubbles.push({
      mesh,
      speed: 0.65 + Math.random() * 0.9,
      surfaceY,
      wobble: Math.random() * Math.PI * 2,
      life: 0,
    });
  }

  emitVapor(centerX, surfaceY, aroma = false) {
    if (this.vapors.length > 26) return;
    const mat = this._vaporMat.clone();
    mat.color.set(aroma ? 0x67e8f9 : 0xe2f2ff);
    mat.opacity = aroma ? 0.24 : 0.17;
    const mesh = new THREE.Mesh(this._vaporGeo, mat);
    mesh.position.set(
      centerX + (Math.random() - 0.5) * 0.85,
      surfaceY + 0.08,
      (Math.random() - 0.5) * 0.55
    );
    mesh.scale.setScalar(0.5 + Math.random() * 0.45);
    this.group.add(mesh);
    this.vapors.push({
      mesh,
      mat,
      velY: 0.42 + Math.random() * 0.32,
      driftX: (Math.random() - 0.5) * 0.22,
      life: 0,
      maxLife: 1.8 + Math.random() * 0.9,
      baseOpacity: mat.opacity,
    });
  }

  burstSparkle(centerX, centerY, colorHex = 0x34d399) {
    for (let i = 0; i < 20; i++) {
      const mat = this._sparkMat.clone();
      mat.color.setHex(i % 2 === 0 ? colorHex : 0x22d3ee);
      const mesh = new THREE.Mesh(this._sparkGeo, mat);
      mesh.position.set(centerX, centerY, 0.2);
      const angle = (Math.PI * 2 * i) / 20 + Math.random() * 0.25;
      const spd = 1.1 + Math.random() * 1.4;
      this.group.add(mesh);
      this.sparkles.push({
        mesh,
        mat,
        vel: new THREE.Vector3(
          Math.cos(angle) * spd,
          Math.sin(angle) * spd * 0.85 + 0.65,
          (Math.random() - 0.5) * 0.9
        ),
        life: 0,
        maxLife: 0.95 + Math.random() * 0.35,
      });
    }
  }

  update(dt) {
    // Drops (gravity)
    for (let i = this.drops.length - 1; i >= 0; i--) {
      const d = this.drops[i];
      d.life += dt;
      d.vel.y -= 9.5 * dt;
      d.mesh.position.addScaledVector(d.vel, dt);
      d.mesh.scale.y = Math.min(2.1, 1 + Math.abs(d.vel.y) * 0.14);
      if (d.mesh.position.y <= d.targetY || d.life > d.maxLife) {
        this.group.remove(d.mesh);
        this.drops.splice(i, 1);
      }
    }

    // Bubbles (rise & wobble)
    for (let i = this.bubbles.length - 1; i >= 0; i--) {
      const b = this.bubbles[i];
      b.life += dt;
      b.mesh.position.y += b.speed * dt;
      b.mesh.position.x += Math.sin(b.life * 9 + b.wobble) * 0.16 * dt;
      if (b.mesh.position.y >= b.surfaceY || b.life > 3) {
        this.group.remove(b.mesh);
        this.bubbles.splice(i, 1);
      }
    }

    // Vapor wisps
    for (let i = this.vapors.length - 1; i >= 0; i--) {
      const v = this.vapors[i];
      v.life += dt;
      v.mesh.position.y += v.velY * dt;
      v.mesh.position.x += v.driftX * dt;
      const t = v.life / v.maxLife;
      v.mesh.scale.addScalar(dt * 0.72);
      v.mat.opacity = v.baseOpacity * (1 - t);
      if (v.life >= v.maxLife) {
        this.group.remove(v.mesh);
        v.mat.dispose();
        this.vapors.splice(i, 1);
      }
    }

    // Sparkles
    for (let i = this.sparkles.length - 1; i >= 0; i--) {
      const s = this.sparkles[i];
      s.life += dt;
      s.vel.y -= 2.4 * dt;
      s.mesh.position.addScaledVector(s.vel, dt);
      s.mesh.rotation.x += 5 * dt;
      s.mesh.rotation.y += 4 * dt;
      const t = s.life / s.maxLife;
      s.mat.opacity = 1 - t;
      s.mesh.scale.setScalar(Math.max(0.01, 1 - t * 0.7));
      if (s.life >= s.maxLife) {
        this.group.remove(s.mesh);
        s.mat.dispose();
        this.sparkles.splice(i, 1);
      }
    }
  }
}
