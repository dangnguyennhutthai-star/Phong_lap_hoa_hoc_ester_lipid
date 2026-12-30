// Tạo mô hình 3D phòng thí nghiệm: lọ hóa chất nhãn Canvas sắc nét, cốc thủy tinh đa pha, giá đỡ & đèn cồn
import * as THREE from 'three';

function createLabelTexture(reagent) {
  const w = 512;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Nền giấy nhãn hóa học hơi ngả kem để tạo cảm giác thật
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, w, h);

  // Dải màu nhận diện nhóm chất bên trên và bên dưới
  ctx.fillStyle = reagent.labelAccent;
  ctx.fillRect(0, 0, w, 30);
  ctx.fillRect(0, h - 18, w, 18);

  // Viền tinh tế
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.16)';
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 36, w - 16, h - 60);

  // Tên loại trên thanh màu
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 17px "Be Vietnam Pro", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(reagent.iupac.toUpperCase(), w / 2, 15);

  // Công thức hóa học cực rõ ở giữa
  ctx.fillStyle = '#0f172a';
  const formulaLen = reagent.shortLabel.length;
  const fontSize = formulaLen > 10 ? 52 : formulaLen > 7 ? 60 : 72;
  ctx.font = `800 ${fontSize}px "JetBrains Mono", monospace`;
  ctx.fillText(reagent.shortLabel, w / 2, 118);

  // Tên tiếng Việt
  ctx.fillStyle = '#334155';
  ctx.font = '600 28px "Be Vietnam Pro", Arial, sans-serif';
  ctx.fillText(reagent.name.slice(0, 22), w / 2, 186);

  // Ký hiệu nhỏ góc phải dưới
  ctx.fillStyle = reagent.labelAccent;
  ctx.font = '700 16px "JetBrains Mono", monospace';
  ctx.textAlign = 'right';
  ctx.fillText('HÓA 12', w - 22, 220);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createBeakerMarkingTexture() {
  const w = 512;
  const h = 384;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(235, 248, 255, 0.72)';
  ctx.fillStyle = 'rgba(235, 248, 255, 0.85)';
  ctx.font = '700 20px "JetBrains Mono", monospace';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';

  const marks = [
    { y: 318, label: '50' },
    { y: 248, label: '100' },
    { y: 178, label: '150' },
    { y: 108, label: '200' },
  ];

  // Chỉ vẽ mặt trước (giữa texture)
  const xStart = 232;
  marks.forEach((m) => {
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(xStart, m.y);
    ctx.lineTo(xStart + 58, m.y);
    ctx.stroke();
    ctx.fillText(`${m.label} mL`, xStart + 66, m.y);
  });

  // Vạch phụ nhỏ
  ctx.lineWidth = 2;
  for (let y = 143; y <= 283; y += 70) {
    ctx.beginPath();
    ctx.moveTo(xStart + 10, y);
    ctx.lineTo(xStart + 42, y);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Tạo biên dạng lọ hóa chất borosilicate bằng LatheGeometry
const BOTTLE_POINTS = [
  new THREE.Vector2(0.0, 0.0),
  new THREE.Vector2(0.37, 0.0),
  new THREE.Vector2(0.41, 0.05),
  new THREE.Vector2(0.42, 0.96),
  new THREE.Vector2(0.38, 1.12),
  new THREE.Vector2(0.24, 1.24),
  new THREE.Vector2(0.16, 1.32),
  new THREE.Vector2(0.16, 1.54),
  new THREE.Vector2(0.19, 1.58),
  new THREE.Vector2(0.17, 1.62),
];

const BOTTLE_GEO = new THREE.LatheGeometry(BOTTLE_POINTS, 28);
const LIQUID_GEO = new THREE.CylinderGeometry(0.365, 0.365, 0.78, 24);
const CAP_GEO = new THREE.CylinderGeometry(0.195, 0.195, 0.24, 20);
const NECK_RING_GEO = new THREE.TorusGeometry(0.175, 0.02, 8, 20);
const LABEL_GEO = new THREE.CylinderGeometry(0.426, 0.426, 0.62, 28, 1, true, -Math.PI * 0.48, Math.PI * 0.96);

export function createBottleMesh(reagent) {
  const group = new THREE.Group();
  group.name = `bottle_${reagent.id}`;
  group.userData = { type: 'bottle', reagentId: reagent.id, reagent };

  // Chất lỏng bên trong lọ
  const liquidMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(reagent.liquidColor),
    transparent: true,
    opacity: reagent.liquidOpacity,
    roughness: 0.14,
    metalness: 0.0,
    clearcoat: 0.9,
  });
  const liquid = new THREE.Mesh(LIQUID_GEO, liquidMat);
  liquid.position.y = 0.44;
  group.add(liquid);

  // Vỏ thủy tinh ngoài
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: reagent.isAmber ? 0xb45309 : reagent.glassTint,
    transparent: true,
    opacity: reagent.isAmber ? 0.52 : 0.28,
    roughness: 0.08,
    metalness: 0.05,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    reflectivity: 0.95,
    depthWrite: false,
  });
  const glass = new THREE.Mesh(BOTTLE_GEO, glassMat);
  group.add(glass);

  // Nắp lọ có màu phân biệt hóa chất
  const capMat = new THREE.MeshStandardMaterial({
    color: reagent.capColor,
    roughness: 0.35,
    metalness: 0.18,
  });
  const cap = new THREE.Mesh(CAP_GEO, capMat);
  cap.position.y = 1.66;
  group.add(cap);

  // Cổ viền thủy tinh
  const neckRing = new THREE.Mesh(
    NECK_RING_GEO,
    new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.45, roughness: 0.1 })
  );
  neckRing.rotation.x = Math.PI / 2;
  neckRing.position.y = 1.54;
  group.add(neckRing);

  // Nhãn hóa chất cong ôm thân lọ (xoay đối diện camera)
  const labelTex = createLabelTexture(reagent);
  const labelMat = new THREE.MeshStandardMaterial({
    map: labelTex,
    roughness: 0.55,
    metalness: 0.0,
    side: THREE.FrontSide,
  });
  const label = new THREE.Mesh(LABEL_GEO, labelMat);
  label.position.y = 0.56;
  // Cylinder arc is centered at +Z when thetaStart = -half, thetaLength = full
  group.add(label);

  // Điểm phát sáng mềm khi hover/chạm
  const glowRing = new THREE.Mesh(
    new THREE.RingGeometry(0.42, 0.54, 28),
    new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    })
  );
  glowRing.rotation.x = -Math.PI / 2;
  glowRing.position.y = 0.02;
  group.add(glowRing);

  // Hộp va chạm vô hình rộng rãi để dễ chụm tay AR
  const hitMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.55, 0.55, 1.95, 12),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitMesh.position.y = 0.9;
  hitMesh.userData = { type: 'bottle', reagentId: reagent.id };
  group.add(hitMesh);

  // Lưu tham chiếu tiện điều khiển animation
  const spout = new THREE.Object3D();
  spout.position.set(0, 1.66, 0);
  group.add(spout);

  group.userData.parts = { glass, glassMat, liquid, cap, glowRing, spout, hitMesh };
  return group;
}

/**
 * Tạo cốc phản ứng trung tâm 250 mL + hệ chất lỏng nhiều lớp + đèn cồn + giá ba chân + nhiệt kế
 */
export function createReactionStation() {
  const root = new THREE.Group();
  root.name = 'reaction_station';

  // === Giá đỡ kim loại & lưới tản nhiệt ===
  const standMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    metalness: 0.72,
    roughness: 0.34,
  });

  // Vòng kiềng đỡ cốc
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.055, 12, 36), standMat);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = -0.05;
  root.add(ring);

  // Tấm lưới tản nhiệt mờ
  const gauze = new THREE.Mesh(
    new THREE.CylinderGeometry(1.12, 1.12, 0.04, 28),
    new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.55, roughness: 0.68, transparent: true, opacity: 0.85 })
  );
  gauze.position.y = -0.05;
  root.add(gauze);

  // 3 chân kiềng
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3 + Math.PI / 6;
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.048, 1.62, 10), standMat);
    leg.position.set(Math.cos(a) * 1.18, -0.85, Math.sin(a) * 1.18);
    leg.rotation.z = Math.cos(a) * 0.08;
    leg.rotation.x = -Math.sin(a) * 0.08;
    root.add(leg);
  }

  // === Đèn cồn (Bunsen / Spirit Burner) dưới kiềng ===
  const burnerGroup = new THREE.Group();
  burnerGroup.position.set(0, -1.35, 0);
  burnerGroup.userData = { type: 'burner' };

  const burnerBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.36, 0.44, 0.32, 24),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.5, roughness: 0.38 })
  );
  burnerGroup.add(burnerBase);

  const burnerTube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.14, 0.45, 18),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.82, roughness: 0.25 })
  );
  burnerTube.position.y = 0.35;
  burnerGroup.add(burnerTube);

  // Ngọn lửa 2 lớp (ngoài cam/xanh, trong sáng trắng)
  const flameOuter = new THREE.Mesh(
    new THREE.ConeGeometry(0.24, 0.72, 16),
    new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  flameOuter.position.y = 0.92;
  flameOuter.visible = false;
  burnerGroup.add(flameOuter);

  const flameMid = new THREE.Mesh(
    new THREE.ConeGeometry(0.16, 0.54, 14),
    new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.82,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  flameMid.position.y = 0.84;
  flameMid.visible = false;
  burnerGroup.add(flameMid);

  const flameLight = new THREE.PointLight(0xff9f43, 0, 5.5);
  flameLight.position.set(0, 0.95, 0);
  burnerGroup.add(flameLight);

  const burnerHit = new THREE.Mesh(
    new THREE.CylinderGeometry(0.55, 0.55, 1.0, 12),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  burnerHit.position.y = 0.2;
  burnerHit.userData = { type: 'burner' };
  burnerGroup.add(burnerHit);

  root.add(burnerGroup);

  // === Cốc thủy tinh 250 mL ===
  const beakerGroup = new THREE.Group();
  beakerGroup.name = 'reaction_beaker';

  // Đáy cốc
  const baseDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(1.04, 1.04, 0.08, 36),
    new THREE.MeshPhysicalMaterial({
      color: 0xe6f6ff,
      transparent: true,
      opacity: 0.34,
      roughness: 0.08,
      clearcoat: 1.0,
    })
  );
  baseDisc.position.y = 0.04;
  beakerGroup.add(baseDisc);

  // Lớp chất lỏng dưới (pha nước / dung dịch chính)
  const bottomLiquidMat = new THREE.MeshPhysicalMaterial({
    color: 0xd0efff,
    transparent: true,
    opacity: 0.45,
    roughness: 0.14,
    metalness: 0.0,
    clearcoat: 0.85,
  });
  const bottomLiquid = new THREE.Mesh(new THREE.CylinderGeometry(0.98, 0.98, 1.0, 32), bottomLiquidMat);
  bottomLiquid.position.y = 0.5;
  bottomLiquid.scale.y = 0.001;
  bottomLiquid.visible = false;
  beakerGroup.add(bottomLiquid);

  // Lớp chất lỏng trên (pha Ester / Lipid nổi trên mặt)
  const topLiquidMat = new THREE.MeshPhysicalMaterial({
    color: 0xe8fbff,
    transparent: true,
    opacity: 0.62,
    roughness: 0.1,
    metalness: 0.02,
    clearcoat: 1.0,
  });
  const topLiquid = new THREE.Mesh(new THREE.CylinderGeometry(0.985, 0.985, 1.0, 32), topLiquidMat);
  topLiquid.scale.y = 0.001;
  topLiquid.visible = false;
  beakerGroup.add(topLiquid);

  // Lớp xà phòng rắn màu trắng ngà nổi trên cùng
  const soapMat = new THREE.MeshStandardMaterial({
    color: 0xfefdf7,
    roughness: 0.72,
    metalness: 0.0,
    transparent: true,
    opacity: 0.96,
  });
  const soapLayer = new THREE.Mesh(new THREE.CylinderGeometry(0.97, 0.94, 1.0, 28), soapMat);
  soapLayer.scale.y = 0.001;
  soapLayer.visible = false;
  beakerGroup.add(soapLayer);

  // Vòng meniscus mặt thoáng
  const meniscus = new THREE.Mesh(
    new THREE.TorusGeometry(0.965, 0.022, 8, 36),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.48 })
  );
  meniscus.rotation.x = Math.PI / 2;
  meniscus.visible = false;
  beakerGroup.add(meniscus);

  // Thân cốc thủy tinh (mở 2 đầu)
  const beakerGlass = new THREE.Mesh(
    new THREE.CylinderGeometry(1.06, 1.02, 2.38, 40, 1, true),
    new THREE.MeshPhysicalMaterial({
      color: 0xeaf7ff,
      transparent: true,
      opacity: 0.24,
      roughness: 0.06,
      metalness: 0.08,
      clearcoat: 1.0,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  beakerGlass.position.y = 1.22;
  beakerGroup.add(beakerGlass);

  // Nhãn vạch chia mL
  const markings = new THREE.Mesh(
    new THREE.CylinderGeometry(1.066, 1.026, 2.2, 40, 1, true),
    new THREE.MeshBasicMaterial({
      map: createBeakerMarkingTexture(),
      transparent: true,
      depthWrite: false,
    })
  );
  markings.position.y = 1.22;
  beakerGroup.add(markings);

  // Miệng cốc dày bo tròn
  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(1.06, 0.036, 12, 40),
    new THREE.MeshPhysicalMaterial({
      color: 0xeef9ff,
      transparent: true,
      opacity: 0.62,
      roughness: 0.08,
      clearcoat: 1,
    })
  );
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 2.41;
  beakerGroup.add(rim);

  // Vòng AR định vị vùng đổ hóa chất
  const pourZoneRing = new THREE.Mesh(
    new THREE.RingGeometry(1.02, 1.18, 40),
    new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    })
  );
  pourZoneRing.rotation.x = -Math.PI / 2;
  pourZoneRing.position.y = 2.52;
  beakerGroup.add(pourZoneRing);

  // Nhiệt kế thủy ngân gắn bên phải cốc
  const thermGroup = new THREE.Group();
  thermGroup.position.set(1.22, 1.25, 0.1);
  const thermGlass = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.055, 2.0, 14),
    new THREE.MeshPhysicalMaterial({ color: 0xe2f5ff, transparent: true, opacity: 0.42, roughness: 0.08 })
  );
  thermGroup.add(thermGlass);
  const thermBulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 14, 14),
    new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0x7f1d1d, emissiveIntensity: 0.35, roughness: 0.2 })
  );
  thermBulb.position.y = -0.98;
  thermGroup.add(thermBulb);
  const thermMercury = new THREE.Mesh(
    new THREE.CylinderGeometry(0.025, 0.025, 1.0, 10),
    new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 0.4 })
  );
  thermMercury.position.y = -0.5;
  thermGroup.add(thermMercury);
  beakerGroup.add(thermGroup);

  root.add(beakerGroup);

  return {
    root,
    beakerGroup,
    burnerGroup,
    flameOuter,
    flameMid,
    flameLight,
    bottomLiquid,
    bottomLiquidMat,
    topLiquid,
    topLiquidMat,
    soapLayer,
    soapMat,
    meniscus,
    pourZoneRing,
    thermMercury,
  };
}

/**
 * Kệ kính AR trong suốt đặt 2 bên trái/phải
 */
export function createSideShelf(x, y, z, width = 2.6, depth = 1.15) {
  const geo = new THREE.BoxGeometry(width, 0.07, depth);
  const mat = new THREE.MeshPhysicalMaterial({
    color: 0xbde8ff,
    transparent: true,
    opacity: 0.22,
    roughness: 0.14,
    metalness: 0.1,
    clearcoat: 0.85,
  });
  const shelf = new THREE.Mesh(geo, mat);
  shelf.position.set(x, y, z);

  // Đường viền trước sáng nhẹ để định hình không gian AR
  const edge = new THREE.Mesh(
    new THREE.BoxGeometry(width, 0.025, 0.025),
    new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.48 })
  );
  edge.position.set(0, 0.03, depth / 2);
  shelf.add(edge);
  return shelf;
}
