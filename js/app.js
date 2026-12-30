// Bộ điều phối chính: Three.js 3D Lab + AR Camera + MediaPipe Hand Gestures + Chemistry Engine
import * as THREE from 'three';
import { REAGENTS, REAGENT_MAP, EXPERIMENTS, evaluateReaction } from './chemistry.js';
import { createBottleMesh, createReactionStation, createSideShelf } from './bottles3d.js';
import { LabParticles } from './particles.js';
import { HandTracker } from './handTracker.js';
import { LabAudio } from './audio.js';
import { MoleculeViewer } from './moleculeViewer.js';

// ================== DOM Elements ==================
const el = {
  video: document.getElementById('ar-video'),
  vignette: document.getElementById('camera-vignette'),
  threeCanvas: document.getElementById('three-canvas'),
  handCanvas: document.getElementById('hand-canvas'),
  tooltip: document.getElementById('bottle-tooltip'),
  tooltipFormula: document.getElementById('tooltip-formula'),
  tooltipName: document.getElementById('tooltip-name'),
  tooltipMeta: document.getElementById('tooltip-meta'),
  pourIndicator: document.getElementById('pour-indicator'),
  pourRingFill: document.getElementById('pour-ring-fill'),
  pourLabel: document.getElementById('pour-label'),
  tempReadout: document.getElementById('temp-readout'),
  volumeReadout: document.getElementById('volume-readout'),
  phaseDot: document.getElementById('phase-dot'),
  phaseText: document.getElementById('phase-text'),
  btnCamera: document.getElementById('btn-camera'),
  cameraBtnLabel: document.getElementById('camera-btn-label'),
  handBadge: document.getElementById('hand-status-badge'),
  handIcon: document.getElementById('hand-gesture-icon'),
  handText: document.getElementById('hand-gesture-text'),
  btnMolecules: document.getElementById('btn-molecules'),
  btnGuide: document.getElementById('btn-guide'),
  btnSound: document.getElementById('btn-sound'),
  soundOn: document.getElementById('sound-icon-on'),
  soundOff: document.getElementById('sound-icon-off'),
  leftPanel: document.getElementById('left-panel'),
  rightPanel: document.getElementById('right-panel'),
  btnToggleLeft: document.getElementById('btn-toggle-left'),
  btnToggleRight: document.getElementById('btn-toggle-right'),
  expList: document.getElementById('experiment-list'),
  recipeCard: document.getElementById('active-recipe-card'),
  recipeTitle: document.getElementById('recipe-title'),
  recipeSteps: document.getElementById('recipe-steps'),
  btnClearRecipe: document.getElementById('btn-clear-recipe'),
  contentsList: document.getElementById('beaker-contents-list'),
  rxCard: document.getElementById('reaction-card'),
  rxName: document.getElementById('rx-name'),
  rxEq: document.getElementById('rx-equation'),
  rxProgressWrap: document.getElementById('rx-progress-wrap'),
  rxProgressBar: document.getElementById('rx-progress-bar'),
  rxProgressPct: document.getElementById('reaction-progress-pct'),
  rxPhenom: document.getElementById('rx-phenomenon'),
  rxHint: document.getElementById('rx-hint'),
  eventLog: document.getElementById('event-log'),
  btnHeat: document.getElementById('btn-heat'),
  btnShake: document.getElementById('btn-shake'),
  btnExtraShelf: document.getElementById('btn-extra-shelf'),
  shelfLabel: document.getElementById('shelf-label'),
  btnReset: document.getElementById('btn-reset'),
  toastContainer: document.getElementById('toast-container'),
  welcomeOverlay: document.getElementById('welcome-overlay'),
  btnStartAR: document.getElementById('btn-start-ar'),
  btnStartStudio: document.getElementById('btn-start-studio'),
  guideModal: document.getElementById('guide-modal'),
  btnCloseGuide: document.getElementById('btn-close-guide'),
  moleculeModal: document.getElementById('molecule-modal'),
  btnCloseMolecule: document.getElementById('btn-close-molecule'),
  moleculeCanvas: document.getElementById('molecule-canvas'),
  moleculeList: document.getElementById('molecule-list'),
  molInfoName: document.getElementById('mol-info-name'),
  molInfoFormula: document.getElementById('mol-info-formula'),
  molInfoDesc: document.getElementById('mol-info-desc'),
};

// ================== Lab State ==================
const state = {
  contents: {}, // reagentId -> volume (mL)
  products: new Set(),
  reactionProgress: {}, // reactionId -> 0..1
  completedReactions: new Set(),
  heating: false,
  temp: 25,
  shakeTime: 0,
  activeShelf: 'main', // 'main' | 'extra'
  selectedExpId: null,
  arMode: false,
  lastRxId: null,
};

// ================== Three.js Setup ==================
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 1.85, 11.2);
camera.lookAt(0, 0.3, 0);

const renderer = new THREE.WebGLRenderer({
  canvas: el.threeCanvas,
  antialias: true,
  alpha: true,
  powerPreference: 'high-performance',
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;

// Ánh sáng phòng thí nghiệm sắc nét (làm nổi thủy tinh borosilicate)
const hemiLight = new THREE.HemisphereLight(0xeef8ff, 0x1e2d3d, 1.15);
scene.add(hemiLight);

const keyLight = new THREE.DirectionalLight(0xffffff, 1.75);
keyLight.position.set(5, 9, 8);
scene.add(keyLight);

const fillLight = new THREE.DirectionalLight(0x7dd3fc, 0.72);
fillLight.position.set(-7, 4, 5);
scene.add(fillLight);

const rimLight = new THREE.DirectionalLight(0xfde68a, 0.45);
rimLight.position.set(0, 5, -7);
scene.add(rimLight);

// Bàn phòng thí nghiệm 3D (ẩn khi bật Camera AR để lộ webcam)
const studioTable = new THREE.Group();
const tableTop = new THREE.Mesh(
  new THREE.BoxGeometry(22, 0.3, 10),
  new THREE.MeshStandardMaterial({
    color: 0x132232,
    roughness: 0.46,
    metalness: 0.18,
  })
);
tableTop.position.set(0, -1.78, -0.5);
studioTable.add(tableTop);

const tableEdge = new THREE.Mesh(
  new THREE.BoxGeometry(22, 0.04, 0.05),
  new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.35 })
);
tableEdge.position.set(0, -1.62, 4.5);
studioTable.add(tableEdge);
scene.add(studioTable);

// Trạm phản ứng trung tâm
const station = createReactionStation();
station.root.position.set(0, 0.0, 0);
scene.add(station.root);

// Kệ kính hai bên
const leftShelfBottom = createSideShelf(-3.75, -1.25, 0.1, 2.55, 1.2);
const leftShelfTop = createSideShelf(-3.75, 0.95, -0.35, 2.55, 1.15);
const rightShelfBottom = createSideShelf(3.75, -1.25, 0.1, 2.55, 1.2);
const rightShelfTop = createSideShelf(3.75, 0.95, -0.35, 2.55, 1.15);
scene.add(leftShelfBottom, leftShelfTop, rightShelfBottom, rightShelfTop);

// Tính tọa độ cố định trên kệ cho từng lọ
function getHomeSlotPosition(reagent) {
  const isLeft = reagent.side === 'left';
  const sign = isLeft ? -1 : 1;
  if (reagent.shelf === 'extra') {
    const col = reagent.slot === 1 ? -0.62 : 0.62;
    return new THREE.Vector3(sign * 3.75 + col, -1.21, 0.18);
  }
  const topRow = reagent.slot < 2;
  const colIdx = reagent.slot % 2;
  const offsetX = colIdx === 0 ? -0.62 : 0.62;
  return new THREE.Vector3(
    sign * 3.75 + offsetX,
    topRow ? 0.99 : -1.21,
    topRow ? -0.32 : 0.18
  );
}

// Tạo tất cả 12 lọ hóa chất 3D
const bottles = [];
const bottleHitTargets = [];
const bottleMap = new Map();

for (const reagent of REAGENTS) {
  const mesh = createBottleMesh(reagent);
  const homePos = getHomeSlotPosition(reagent);
  mesh.position.copy(homePos);
  // Xoay nhẹ hướng về phía tâm/camera để dễ đọc nhãn
  const homeRotY = reagent.side === 'left' ? 0.22 : -0.22;
  mesh.rotation.y = homeRotY;
  const record = {
    reagent,
    mesh,
    homePos,
    homeRotY,
    targetPos: homePos.clone(),
    pouring: false,
    pourProgress: 0,
    visibleOnShelf: reagent.shelf === 'main',
    grabbed: false,
  };
  mesh.visible = record.visibleOnShelf;
  scene.add(mesh);
  bottles.push(record);
  bottleMap.set(reagent.id, record);
  bottleHitTargets.push(mesh.userData.parts.hitMesh);
}

// Hạt 3D, Âm thanh, Hand Tracker, Molecule Viewer
const particles = new LabParticles(scene);
const audio = new LabAudio();
const handTracker = new HandTracker(el.video, el.handCanvas);
const moleculeViewer = new MoleculeViewer(el.moleculeCanvas, el.moleculeList, {
  name: el.molInfoName,
  formula: el.molInfoFormula,
  desc: el.molInfoDesc,
});

// ================== Interaction (Hand + Mouse/Touch) ==================
const raycaster = new THREE.Raycaster();
const dragPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -0.4);
const planeIntersect = new THREE.Vector3();
const pointerNDC = new THREE.Vector2();

let activeGrab = null; // bottle record
let grabSource = null; // 'mouse' | 'hand'
let hoveredBottle = null;
let pointerDown = false;
let lastMouseX = 0;
let mouseShakeAccum = 0;
let lastMouseShakeTime = 0;
let handWasPinching = false;

// Bố cục responsive theo tỷ lệ màn hình
function adjustCameraForViewport() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const aspect = w / h;
  camera.aspect = aspect;
  if (aspect < 0.85) {
    // Mobile dọc: kéo camera lùi để thấy toàn bộ kệ trái/phải
    camera.position.set(0, 2.35, 16.5);
  } else if (aspect < 1.25) {
    camera.position.set(0, 2.0, 13.6);
  } else {
    camera.position.set(0, 1.8, 10.9);
  }
  camera.lookAt(0, 0.25, 0);
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
  handTracker.resize(w, h);
}

window.addEventListener('resize', () => {
  adjustCameraForViewport();
  if (moleculeViewer.active) moleculeViewer.resize();
});
adjustCameraForViewport();

function screenToNDC(clientX, clientY) {
  pointerNDC.x = (clientX / window.innerWidth) * 2 - 1;
  pointerNDC.y = -(clientY / window.innerHeight) * 2 + 1;
}

function pickBottleAtNDC(ndc) {
  raycaster.setFromCamera(ndc, camera);
  const visibleHits = bottleHitTargets.filter((hit) => hit.parent.visible);
  const hits = raycaster.intersectObjects(visibleHits, false);
  if (hits.length > 0) {
    return bottleMap.get(hits[0].object.userData.reagentId);
  }
  return null;
}

function pickBurnerAtNDC(ndc) {
  raycaster.setFromCamera(ndc, camera);
  const hits = raycaster.intersectObjects(station.burnerGroup.children, true);
  return hits.length > 0;
}

function grabBottle(record, source) {
  if (!record || !record.visibleOnShelf) return;
  audio.unlock();
  audio.playClink(true);
  activeGrab = record;
  grabSource = source;
  record.grabbed = true;
  el.threeCanvas.classList.add('grabbing');
}

function releaseBottle() {
  if (!activeGrab) return;
  activeGrab.grabbed = false;
  activeGrab.pouring = false;
  activeGrab.pourProgress = 0;
  audio.setPouring(false);
  audio.playClink(false);
  activeGrab = null;
  grabSource = null;
  el.threeCanvas.classList.remove('grabbing');
  el.pourIndicator.classList.add('hidden');
}

function updateGrabPositionFromNDC(ndc) {
  if (!activeGrab) return;
  raycaster.setFromCamera(ndc, camera);
  if (raycaster.ray.intersectPlane(dragPlane, planeIntersect)) {
    const x = THREE.MathUtils.clamp(planeIntersect.x, -5.2, 5.2);
    const y = THREE.MathUtils.clamp(planeIntersect.y - 0.55, -1.6, 3.8);
    activeGrab.targetPos.set(x, y, 0.55);
  }
}

// Mouse / Touch Events
el.threeCanvas.addEventListener('pointerdown', (e) => {
  if (e.button !== 0 && e.pointerType === 'mouse') return;
  audio.unlock();
  pointerDown = true;
  lastMouseX = e.clientX;
  screenToNDC(e.clientX, e.clientY);
  const hitBottle = pickBottleAtNDC(pointerNDC);
  if (hitBottle) {
    grabBottle(hitBottle, 'mouse');
    updateGrabPositionFromNDC(pointerNDC);
    el.threeCanvas.setPointerCapture(e.pointerId);
    return;
  }
  if (pickBurnerAtNDC(pointerNDC)) {
    toggleHeat();
  }
});

el.threeCanvas.addEventListener('pointermove', (e) => {
  screenToNDC(e.clientX, e.clientY);
  if (activeGrab && grabSource === 'mouse') {
    updateGrabPositionFromNDC(pointerNDC);
    // Phát hiện lắc chuột nhanh
    const dx = Math.abs(e.clientX - lastMouseX);
    lastMouseX = e.clientX;
    if (dx > 28) {
      mouseShakeAccum += 0.25;
      if (mouseShakeAccum > 1 && performance.now() - lastMouseShakeTime > 900) {
        triggerShake();
        mouseShakeAccum = 0;
        lastMouseShakeTime = performance.now();
      }
    }
    return;
  }
  if (!pointerDown) {
    hoveredBottle = pickBottleAtNDC(pointerNDC);
    el.threeCanvas.style.cursor = hoveredBottle ? 'grab' : 'default';
  }
});

const endPointer = () => {
  pointerDown = false;
  if (grabSource === 'mouse') releaseBottle();
};
el.threeCanvas.addEventListener('pointerup', endPointer);
el.threeCanvas.addEventListener('pointercancel', endPointer);

// ================== Chemistry Actions ==================
function addLog(text) {
  const li = document.createElement('li');
  li.textContent = text;
  el.eventLog.prepend(li);
  while (el.eventLog.children.length > 10) {
    el.eventLog.removeChild(el.eventLog.lastChild);
  }
}

function showToast(msg, type = 'info') {
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.textContent = msg;
  el.toastContainer.appendChild(t);
  setTimeout(() => {
    t.style.opacity = '0';
    t.style.transform = 'translateY(-6px)';
    t.style.transition = 'all 220ms ease';
    setTimeout(() => t.remove(), 230);
  }, 2600);
}

function addChemical(reagentId, amount) {
  const r = REAGENT_MAP[reagentId];
  if (!r) return;
  const current = state.contents[reagentId] || 0;
  const total = Object.values(state.contents).reduce((a, b) => a + b, 0);
  if (total >= 240) return;
  const added = Math.min(amount, 240 - total);
  state.contents[reagentId] = current + added;
}

function toggleHeat(force) {
  const next = typeof force === 'boolean' ? force : !state.heating;
  if (next === state.heating) return;
  state.heating = next;
  el.btnHeat.setAttribute('aria-pressed', String(next));
  el.btnHeat.classList.toggle('active-heat', next);
  station.flameOuter.visible = next;
  station.flameMid.visible = next;
  audio.playFlameToggle(next);
  if (next) {
    showToast('Đã bật đèn cồn đun cách thủy (t°)', 'warn');
    addLog('Bật đèn cồn — bắt đầu gia nhiệt.');
  } else {
    showToast('Đã tắt đèn cồn', 'info');
    audio.setBoiling(false);
  }
  syncUI();
}

function triggerShake() {
  state.shakeTime = 0.72;
  audio.playBubblePop();
  // Lắc tăng tốc phản ứng nhẹ
  const evalRx = evaluateReaction(state);
  if (evalRx.activeId && evalRx.canProgress) {
    const cur = state.reactionProgress[evalRx.activeId] || 0;
    state.reactionProgress[evalRx.activeId] = Math.min(1, cur + 0.14);
  }
  showToast('Đang lắc trộn hỗn hợp...', 'info');
}

function toggleShelf() {
  state.activeShelf = state.activeShelf === 'main' ? 'extra' : 'main';
  const isExtra = state.activeShelf === 'extra';
  el.btnExtraShelf.setAttribute('aria-pressed', String(isExtra));
  el.btnExtraShelf.classList.toggle('active-shelf', isExtra);
  el.shelfLabel.textContent = isExtra ? 'Về kệ chính' : 'Kệ mở rộng';

  if (activeGrab && activeGrab.reagent.shelf !== state.activeShelf) {
    releaseBottle();
  }

  bottles.forEach((b) => {
    const show = b.reagent.shelf === state.activeShelf;
    b.visibleOnShelf = show;
    b.mesh.visible = show;
  });
  leftShelfTop.visible = !isExtra;
  rightShelfTop.visible = !isExtra;

  showToast(
    isExtra
      ? 'Kệ mở rộng: NaCl bão hòa, H₂O, Cu(OH)₂, Glycerol'
      : 'Đã quay lại kệ chính (8 hóa chất)',
    'info'
  );
}

function resetBeaker() {
  releaseBottle();
  state.contents = {};
  state.products.clear();
  state.reactionProgress = {};
  state.completedReactions.clear();
  state.lastRxId = null;
  state.heating = false;
  state.temp = 25;
  el.btnHeat.setAttribute('aria-pressed', 'false');
  el.btnHeat.classList.remove('active-heat');
  station.flameOuter.visible = false;
  station.flameMid.visible = false;
  station.flameLight.intensity = 0;
  audio.setBoiling(false);
  audio.playClink(false);
  addLog('Đã rửa sạch cốc phản ứng.');
  showToast('Đã đổ bỏ và rửa sạch cốc', 'info');
  syncUI();
}

// ================== Guided Experiments UI ==================
function renderExperimentList() {
  el.expList.innerHTML = '';
  EXPERIMENTS.forEach((exp) => {
    const btn = document.createElement('button');
    btn.className = `exp-item${state.selectedExpId === exp.id ? ' active' : ''}`;
    btn.innerHTML = `
      <div class="exp-item-top">
        <span class="exp-item-title">${exp.title}</span>
        <span class="exp-tag ${exp.tagType}">${exp.tag}</span>
      </div>
      <div class="exp-item-sub">${exp.summary}</div>
    `;
    btn.addEventListener('click', () => {
      state.selectedExpId = exp.id;
      renderExperimentList();
      syncRecipeCard();
      showToast(`Đã chọn: ${exp.title}`, 'info');
    });
    el.expList.appendChild(btn);
  });
}

let lastRecipeSig = '';
let lastContentsSig = '';

function syncRecipeCard() {
  const exp = EXPERIMENTS.find((e) => e.id === state.selectedExpId);
  if (!exp) {
    el.recipeCard.classList.add('hidden');
    lastRecipeSig = '';
    return;
  }
  el.recipeCard.classList.remove('hidden');
  el.recipeTitle.textContent = exp.title;
  const sig = `${exp.id}:${exp.steps.map((s) => (s.check(state) ? '1' : '0')).join('')}`;
  if (sig === lastRecipeSig) return;
  lastRecipeSig = sig;
  el.recipeSteps.innerHTML = '';
  exp.steps.forEach((step) => {
    const done = step.check(state);
    const row = document.createElement('div');
    row.className = `recipe-step${done ? ' done' : ''}`;
    row.innerHTML = `<span class="step-check">${done ? '✓' : ''}</span><span>${step.text}</span>`;
    el.recipeSteps.appendChild(row);
  });
}

// ================== Main UI Sync ==================
function syncUI() {
  const totalVol = Math.round(Object.values(state.contents).reduce((a, b) => a + b, 0));
  el.volumeReadout.textContent = `${totalVol} mL`;
  el.tempReadout.textContent = `${Math.round(state.temp)}°C`;

  // Contents chips (only rebuild when contents change)
  const entries = Object.entries(state.contents).filter(([, v]) => v > 0.5);
  const cSig = entries.map(([id, vol]) => `${id}:${Math.round(vol)}`).join('|');
  if (cSig !== lastContentsSig) {
    lastContentsSig = cSig;
    if (entries.length === 0) {
      el.contentsList.innerHTML = '<span class="empty-hint">Hãy chụm tay (hoặc kéo) một lọ hóa chất đổ vào cốc ở giữa.</span>';
    } else {
      el.contentsList.innerHTML = entries
        .map(([id, vol]) => {
          const r = REAGENT_MAP[id];
          return `<span class="chem-chip"><i class="chem-chip-dot" style="background:${r.liquidColor}"></i>${r.shortLabel} <span style="opacity:.6">${Math.round(vol)}mL</span></span>`;
        })
        .join('');
    }
  }

  // Reaction panel
  const rx = evaluateReaction(state);
  el.phaseText.textContent = rx.visual.phaseLabel;
  el.phaseDot.className = 'phase-dot';
  if (rx.status === 'complete') el.phaseDot.classList.add('done');
  else if (rx.status === 'active') el.phaseDot.classList.add('reacting');
  else if (state.heating) el.phaseDot.classList.add('heating');

  el.rxCard.className = `reaction-card ${rx.status}`;
  el.rxName.textContent = rx.name;
  el.rxEq.textContent = rx.equation;
  el.rxPhenom.textContent = rx.phenomenon;

  if (rx.hint) {
    el.rxHint.textContent = rx.hint;
    el.rxHint.classList.remove('hidden');
  } else {
    el.rxHint.classList.add('hidden');
  }

  const prog = rx.activeId ? state.reactionProgress[rx.activeId] ?? 0 : 0;
  if (rx.activeId && (rx.status === 'active' || rx.status === 'complete')) {
    el.rxProgressWrap.classList.remove('hidden');
    const pct = Math.round(prog * 100);
    el.rxProgressBar.style.width = `${pct}%`;
    el.rxProgressPct.textContent = `${pct}%`;
  } else {
    el.rxProgressWrap.classList.add('hidden');
    el.rxProgressPct.textContent = '';
  }

  if (rx.activeId && rx.activeId !== state.lastRxId && rx.status !== 'idle') {
    state.lastRxId = rx.activeId;
    addLog(`${rx.name}.`);
  }

  syncRecipeCard();
}

// ================== AR Camera Toggle ==================
async function setARCamera(enable) {
  if (!enable) {
    handTracker.stop();
    state.arMode = false;
    studioTable.visible = true;
    el.vignette.classList.add('hidden');
    el.btnCamera.classList.remove('active', 'loading');
    el.cameraBtnLabel.textContent = 'Bật Camera AR';
    el.handIcon.textContent = '🖱️';
    el.handText.textContent = 'Chế độ chuột';
    el.handBadge.classList.remove('pinching');
    return;
  }

  el.btnCamera.classList.add('loading');
  el.cameraBtnLabel.textContent = 'Đang kết nối...';
  try {
    await handTracker.start((statusText) => {
      el.handText.textContent = statusText;
    });
    state.arMode = true;
    studioTable.visible = false;
    el.vignette.classList.remove('hidden');
    el.btnCamera.classList.remove('loading');
    el.btnCamera.classList.add('active');
    el.cameraBtnLabel.textContent = 'Camera AR đang bật';
    el.handIcon.textContent = '✋';
    el.handText.textContent = 'Đưa tay vào khung hình';
    showToast('Camera AR sẵn sàng! Chụm ngón để cầm lọ hóa chất.', 'success');
  } catch (err) {
    el.btnCamera.classList.remove('loading', 'active');
    el.cameraBtnLabel.textContent = 'Bật Camera AR';
    el.handIcon.textContent = '🖱️';
    el.handText.textContent = 'Chế độ chuột';
    showToast(err?.message || 'Không mở được camera. Bạn vẫn có thể kéo chuột bình thường!', 'warn');
  }
}

// ================== Button Bindings ==================
el.btnCamera.addEventListener('click', () => setARCamera(!state.arMode));
el.btnHeat.addEventListener('click', () => toggleHeat());
el.btnShake.addEventListener('click', () => triggerShake());
el.btnExtraShelf.addEventListener('click', () => toggleShelf());
el.btnReset.addEventListener('click', () => resetBeaker());
el.btnClearRecipe.addEventListener('click', () => {
  state.selectedExpId = null;
  renderExperimentList();
  syncRecipeCard();
});

el.btnToggleLeft.addEventListener('click', () => {
  el.leftPanel.classList.toggle('collapsed');
  el.btnToggleLeft.textContent = el.leftPanel.classList.contains('collapsed') ? '›' : '‹';
});
el.btnToggleRight.addEventListener('click', () => {
  el.rightPanel.classList.toggle('collapsed');
  el.btnToggleRight.textContent = el.rightPanel.classList.contains('collapsed') ? '‹' : '›';
});

el.btnSound.addEventListener('click', () => {
  const next = !audio.enabled;
  audio.setEnabled(next);
  el.btnSound.setAttribute('aria-pressed', String(next));
  el.soundOn.classList.toggle('hidden', !next);
  el.soundOff.classList.toggle('hidden', next);
});

el.btnGuide.addEventListener('click', () => el.guideModal.classList.remove('hidden'));
el.btnCloseGuide.addEventListener('click', () => el.guideModal.classList.add('hidden'));
el.guideModal.addEventListener('click', (e) => {
  if (e.target === el.guideModal) el.guideModal.classList.add('hidden');
});

el.btnMolecules.addEventListener('click', () => {
  el.moleculeModal.classList.remove('hidden');
  moleculeViewer.start();
});
el.btnCloseMolecule.addEventListener('click', () => {
  el.moleculeModal.classList.add('hidden');
  moleculeViewer.stop();
});
el.moleculeModal.addEventListener('click', (e) => {
  if (e.target === el.moleculeModal) {
    el.moleculeModal.classList.add('hidden');
    moleculeViewer.stop();
  }
});

// Welcome Overlay
el.btnStartAR.addEventListener('click', () => {
  audio.unlock();
  el.welcomeOverlay.classList.add('hidden');
  setARCamera(true);
});
el.btnStartStudio.addEventListener('click', () => {
  audio.unlock();
  el.welcomeOverlay.classList.add('hidden');
  showToast('Mẹo: Kéo bất kỳ lọ hóa chất nào lên trên cốc ở giữa để rót!', 'info');
});

// Khởi tạo danh sách thí nghiệm mẫu & log ban đầu
renderExperimentList();
addLog('Phòng thí nghiệm Ester–Lipid đã sẵn sàng.');
syncUI();

// ================== Utility: Project 3D to Screen ==================
const projVec = new THREE.Vector3();
function projectToScreen(worldPos) {
  projVec.copy(worldPos).project(camera);
  return {
    x: (projVec.x * 0.5 + 0.5) * window.innerWidth,
    y: (-projVec.y * 0.5 + 0.5) * window.innerHeight,
  };
}

// ================== Animation Loop ==================
const targetBottomColor = new THREE.Color();
const targetTopColor = new THREE.Color();
const spoutWorldPos = new THREE.Vector3();
let lastTime = performance.now();
let uiSyncTimer = 0;
let bubbleTimer = 0;
let vaporTimer = 0;

function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  // 1) Cập nhật nhận diện bàn tay AR (nếu camera đang bật)
  if (state.arMode) {
    const hs = handTracker.detect(now, dt);
    if (hs.detected) {
      el.handBadge.classList.toggle('pinching', hs.pinching);
      if (hs.gesture === 'pinch') {
        el.handIcon.textContent = '🤏';
        el.handText.textContent = activeGrab ? `Đang cầm ${activeGrab.reagent.shortLabel}` : 'Đang chụm tay';
      } else if (hs.gesture === 'victory') {
        el.handIcon.textContent = '✌️';
        el.handText.textContent = 'Giữ để bật/tắt đèn cồn';
      } else if (hs.gesture === 'open') {
        el.handIcon.textContent = '✋';
        el.handText.textContent = 'Bàn tay mở';
      } else {
        el.handIcon.textContent = '👋';
        el.handText.textContent = 'Đã nhận diện tay';
      }

      if (hs.victoryTriggered) toggleHeat();
      if (hs.shakeTriggered) triggerShake();

      // Ánh xạ tọa độ bàn tay sang NDC cho raycast 3D
      pointerNDC.x = hs.x * 2 - 1;
      pointerNDC.y = -(hs.y * 2 - 1);

      if (hs.pinching && !handWasPinching) {
        const hit = pickBottleAtNDC(pointerNDC);
        if (hit) {
          grabBottle(hit, 'hand');
        }
      } else if (hs.pinching && activeGrab && grabSource === 'hand') {
        updateGrabPositionFromNDC(pointerNDC);
      } else if (!hs.pinching && handWasPinching && grabSource === 'hand') {
        releaseBottle();
      } else if (!hs.pinching) {
        hoveredBottle = pickBottleAtNDC(pointerNDC);
      }
      handWasPinching = hs.pinching;
    } else {
      el.handIcon.textContent = '👀';
      el.handText.textContent = 'Đưa tay vào khung hình';
      el.handBadge.classList.remove('pinching');
      if (grabSource === 'hand') releaseBottle();
      handWasPinching = false;
    }
  }

  // 2) Nhiệt độ & Đèn cồn
  const targetTemp = state.heating ? 78 : 25;
  state.temp += (targetTemp - state.temp) * dt * (state.heating ? 0.28 : 0.14);

  if (state.heating) {
    const f1 = 0.92 + Math.sin(now * 0.028) * 0.12;
    const f2 = 0.88 + Math.cos(now * 0.036) * 0.14;
    station.flameOuter.scale.set(f1, 0.9 + Math.sin(now * 0.04) * 0.16, f1);
    station.flameMid.scale.set(f2, 0.92 + Math.cos(now * 0.05) * 0.18, f2);
    station.flameLight.intensity = 2.1 + Math.sin(now * 0.03) * 0.35;
  } else {
    station.flameLight.intensity = Math.max(0, station.flameLight.intensity - dt * 5);
  }

  // Cập nhật cột thủy ngân nhiệt kế
  const tNorm = THREE.MathUtils.clamp((state.temp - 20) / 70, 0.08, 1);
  station.thermMercury.scale.y = tNorm * 1.65;
  station.thermMercury.position.y = -0.92 + (tNorm * 1.65) * 0.5;

  // 3) Hiệu ứng lắc cốc
  if (state.shakeTime > 0) {
    state.shakeTime = Math.max(0, state.shakeTime - dt);
    const amp = Math.sin(now * 0.055) * 0.18 * (state.shakeTime / 0.72);
    station.beakerGroup.position.x = amp;
    station.beakerGroup.rotation.z = -amp * 0.65;
  } else {
    station.beakerGroup.position.x *= 0.85;
    station.beakerGroup.rotation.z *= 0.85;
  }

  // 4) Cập nhật vị trí, độ nghiêng và rót chất lỏng của từng lọ
  let anyPouring = false;
  for (const b of bottles) {
    if (!b.mesh.visible) continue;
    const isHover = hoveredBottle === b || activeGrab === b;
    const goalGlow = isHover ? 0.85 : 0;
    b.mesh.userData.parts.glowRing.material.opacity +=
      (goalGlow - b.mesh.userData.parts.glowRing.material.opacity) * Math.min(1, dt * 10);

    if (b.grabbed) {
      b.mesh.position.lerp(b.targetPos, Math.min(1, dt * 16));
      // Kiểm tra có đang nằm trên miệng cốc trung tâm hay không
      const overBeaker = Math.abs(b.mesh.position.x) < 1.8 && b.mesh.position.y > 0.75;
      station.pourZoneRing.material.opacity +=
        ((overBeaker ? 0.78 : 0.25) - station.pourZoneRing.material.opacity) * Math.min(1, dt * 10);

      if (overBeaker) {
        anyPouring = true;
        b.pouring = true;
        const tiltDir = b.mesh.position.x >= 0 ? 1 : -1;
        b.mesh.rotation.z += (tiltDir * 1.18 - b.mesh.rotation.z) * Math.min(1, dt * 10);
        b.mesh.rotation.y += (0 - b.mesh.rotation.y) * Math.min(1, dt * 10);

        // Rót hóa chất vào cốc + phát hạt lỏng
        const rate = 18 * dt;
        addChemical(b.reagent.id, rate);
        b.pourProgress = Math.min(1, b.pourProgress + dt * 0.65);

        b.mesh.userData.parts.spout.getWorldPosition(spoutWorldPos);
        const totalVol = Object.values(state.contents).reduce((a, v) => a + v, 0);
        const surfY = Math.max(0.25, (totalVol / 240) * 1.9);
        particles.emitPourStream(spoutWorldPos, surfY, b.reagent.liquidColor, 2);

        // Vòng tiến trình rót nổi bên cạnh lọ
        const scr = projectToScreen(b.mesh.position.clone().add(new THREE.Vector3(0, 1.8, 0)));
        el.pourIndicator.classList.remove('hidden');
        el.pourIndicator.style.left = `${scr.x}px`;
        el.pourIndicator.style.top = `${scr.y}px`;
        el.pourRingFill.style.strokeDashoffset = String(163.36 * (1 - b.pourProgress));
        el.pourLabel.textContent = `Đang rót ${b.reagent.shortLabel}`;
      } else {
        b.pouring = false;
        b.pourProgress = Math.max(0, b.pourProgress - dt * 1.5);
        b.mesh.rotation.z += (0 - b.mesh.rotation.z) * Math.min(1, dt * 10);
      }
    } else {
      b.mesh.position.lerp(b.homePos, Math.min(1, dt * 8));
      b.mesh.rotation.z += (0 - b.mesh.rotation.z) * Math.min(1, dt * 9);
      b.mesh.rotation.y += (b.homeRotY - b.mesh.rotation.y) * Math.min(1, dt * 9);
    }
  }

  if (!activeGrab) {
    station.pourZoneRing.material.opacity *= 0.9;
  }
  audio.setPouring(anyPouring, 0.7);
  if (!anyPouring && !el.pourIndicator.classList.contains('hidden')) {
    el.pourIndicator.classList.add('hidden');
  }

  // Tooltip nổi cho lọ đang hover hoặc cầm
  const tipBottle = activeGrab && !activeGrab.pouring ? activeGrab : hoveredBottle;
  if (tipBottle && tipBottle.mesh.visible) {
    const scr = projectToScreen(tipBottle.mesh.position.clone().add(new THREE.Vector3(0, 2.05, 0)));
    el.tooltipFormula.textContent = tipBottle.reagent.formula;
    el.tooltipName.textContent = tipBottle.reagent.name;
    el.tooltipMeta.textContent = tipBottle.reagent.desc;
    el.tooltip.style.left = `${THREE.MathUtils.clamp(scr.x, 120, window.innerWidth - 120)}px`;
    el.tooltip.style.top = `${Math.max(85, scr.y)}px`;
    el.tooltip.classList.remove('hidden');
  } else {
    el.tooltip.classList.add('hidden');
  }

  // 5) Đánh giá & cập nhật tiến trình phản ứng hóa học
  const rx = evaluateReaction(state);
  if (rx.activeId && rx.canProgress) {
    const prev = state.reactionProgress[rx.activeId] || 0;
    const next = Math.min(1, prev + rx.speed * dt);
    state.reactionProgress[rx.activeId] = next;
    if (prev < 0.99 && next >= 0.99 && !state.completedReactions.has(rx.activeId)) {
      state.completedReactions.add(rx.activeId);
      if (rx.produces) rx.produces.forEach((p) => state.products.add(p));
      particles.burstSparkle(0, 1.85, 0x34d399);
      audio.playSuccessChime();
      showToast(`Hoàn thành: ${rx.name}!`, 'success');
      addLog(`Hoàn thành phản ứng: ${rx.name}.`);
      syncUI();
    }
  }

  // 6) Hiển thị các lớp chất lỏng đa pha trong cốc 3D
  const totalVol = Object.values(state.contents).reduce((a, b) => a + b, 0);
  const fillH = Math.min(1.92, (totalVol / 220) * 1.92);

  if (fillH > 0.02) {
    const topFrac = rx.visual.topLayer ? rx.visual.topLayer.thickness : 0;
    const soapFrac = rx.visual.soapLayer || 0;
    const bottomFrac = Math.max(0.18, 1 - topFrac - soapFrac);
    const totalFrac = bottomFrac + topFrac + soapFrac;

    const bottomH = (bottomFrac / totalFrac) * fillH;
    const topH = (topFrac / totalFrac) * fillH;
    const soapH = (soapFrac / totalFrac) * fillH;

    station.bottomLiquid.visible = true;
    station.bottomLiquid.scale.y = Math.max(0.01, bottomH);
    station.bottomLiquid.position.y = 0.08 + bottomH * 0.5;
    targetBottomColor.set(rx.visual.bottomColor);
    station.bottomLiquidMat.color.lerp(targetBottomColor, Math.min(1, dt * 6));
    station.bottomLiquidMat.opacity += (rx.visual.bottomOpacity - station.bottomLiquidMat.opacity) * Math.min(1, dt * 6);

    if (rx.visual.topLayer && topH > 0.02) {
      station.topLiquid.visible = true;
      station.topLiquid.scale.y = topH;
      station.topLiquid.position.y = 0.08 + bottomH + topH * 0.5;
      targetTopColor.set(rx.visual.topLayer.color);
      station.topLiquidMat.color.lerp(targetTopColor, Math.min(1, dt * 6));
      station.topLiquidMat.opacity += (rx.visual.topLayer.opacity - station.topLiquidMat.opacity) * Math.min(1, dt * 6);
    } else {
      station.topLiquid.visible = false;
    }

    if (soapH > 0.02) {
      station.soapLayer.visible = true;
      station.soapLayer.scale.y = soapH;
      station.soapLayer.position.y = 0.08 + bottomH + topH + soapH * 0.5;
    } else {
      station.soapLayer.visible = false;
    }

    station.meniscus.visible = true;
    station.meniscus.position.y = 0.08 + fillH;

    // Bọt sôi & Hơi hương Ester
    bubbleTimer += dt;
    if (rx.visual.bubbles && bubbleTimer > 0.085) {
      bubbleTimer = 0;
      particles.emitBubble(0, 0.14, 0.08 + fillH, 0.85);
      audio.setBoiling(true);
    } else if (!rx.visual.bubbles) {
      audio.setBoiling(false);
    }

    vaporTimer += dt;
    if ((rx.visual.aroma || (state.heating && state.temp > 62)) && vaporTimer > 0.22) {
      vaporTimer = 0;
      particles.emitVapor(0, 0.08 + fillH, rx.visual.aroma);
    }
  } else {
    station.bottomLiquid.visible = false;
    station.topLiquid.visible = false;
    station.soapLayer.visible = false;
    station.meniscus.visible = false;
    audio.setBoiling(false);
  }

  particles.update(dt);

  // Sync HUD 10 lần/giây để mượt & tiết kiệm CPU
  uiSyncTimer += dt;
  if (uiSyncTimer >= 0.1) {
    uiSyncTimer = 0;
    syncUI();
  }

  renderer.render(scene, camera);
}

window.__ESTER_LAB_READY__ = true;
requestAnimationFrame(animate);
