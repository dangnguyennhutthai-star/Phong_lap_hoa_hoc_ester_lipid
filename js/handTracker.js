// Nhận diện bàn tay theo thời gian thực bằng MediaPipe HandLandmarker + vẽ khung xương AR

const HAND_CONNECTIONS = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [5, 9], [9, 10], [10, 11], [11, 12],
  [9, 13], [13, 14], [14, 15], [15, 16],
  [13, 17], [17, 18], [18, 19], [19, 20],
  [0, 17],
];

function dist2(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

export class HandTracker {
  constructor(videoEl, overlayCanvas) {
    this.video = videoEl;
    this.canvas = overlayCanvas;
    this.ctx = overlayCanvas.getContext('2d');
    this.landmarker = null;
    this.stream = null;
    this.active = false;
    this.lastVideoTime = -1;

    // Trạng thái làm mượt & cử chỉ
    this.smoothedX = 0.5;
    this.smoothedY = 0.5;
    this.isPinching = false;
    this.prevX = 0.5;
    this.velocityX = 0;
    this.shakeAccum = 0;
    this.lastShakeTime = 0;

    // Cử chỉ 2 ngón tay bật/tắt đèn cồn
    this.victoryHold = 0;
    this.victoryCooldown = 0;
    this.lastDetectMs = 0;

    this.state = {
      detected: false,
      x: 0.5,
      y: 0.5,
      pinching: false,
      gesture: 'none', // 'none' | 'pinch' | 'open' | 'victory'
      roll: 0,
      shakeTriggered: false,
      victoryTriggered: false,
    };
  }

  async start(onStatus) {
    if (this.active) return true;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error('Trình duyệt không hỗ trợ truy cập camera (cần HTTPS hoặc localhost).');
    }

    onStatus?.('Đang mở camera...');
    this.stream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: 'user',
        width: { ideal: 1280 },
        height: { ideal: 720 },
      },
      audio: false,
    });

    this.video.srcObject = this.stream;
    await this.video.play();

    if (!this.landmarker) {
      onStatus?.('Đang tải mô hình nhận diện tay...');
      const visionModule = await import(
        'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.18/vision_bundle.mjs'
      );
      const { FilesetResolver, HandLandmarker } = visionModule;
      const vision = await FilesetResolver.forVisionTasks(
        'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.18/wasm'
      );

      try {
        this.landmarker = await HandLandmarker.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath:
              'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task',
            delegate: 'GPU',
          },
          runningMode: 'VIDEO',
          numHands: 1,
          minHandDetectionConfidence: 0.58,
          minHandPresenceConfidence: 0.55,
          minTrackingConfidence: 0.55,
        });
      } catch {
        // Fallback sang CPU nếu thiết bị không hỗ trợ WebGL delegate cho MediaPipe
        this.landmarker = await HandLandmarker.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath:
              'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task',
            delegate: 'CPU',
          },
          runningMode: 'VIDEO',
          numHands: 1,
          minHandDetectionConfidence: 0.55,
          minHandPresenceConfidence: 0.5,
          minTrackingConfidence: 0.5,
        });
      }
    }

    this.active = true;
    this.video.classList.add('active');
    return true;
  }

  stop() {
    this.active = false;
    this.video.classList.remove('active');
    if (this.stream) {
      this.stream.getTracks().forEach((t) => t.stop());
      this.stream = null;
    }
    this.video.srcObject = null;
    this.isPinching = false;
    this.state.detected = false;
    this.state.pinching = false;
    this.state.gesture = 'none';
    this.clearOverlay();
  }

  resize(width, height) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.floor(width * dpr);
    this.canvas.height = Math.floor(height * dpr);
    this.canvas.style.width = `${width}px`;
    this.canvas.style.height = `${height}px`;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  clearOverlay() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }

  _classifyGesture(lm) {
    const wrist = lm[0];
    const isExtended = (tipIdx, pipIdx) => dist2(lm[tipIdx], wrist) > dist2(lm[pipIdx], wrist) * 1.12;
    const indexUp = isExtended(8, 6);
    const middleUp = isExtended(12, 10);
    const ringUp = isExtended(16, 14);
    const pinkyUp = isExtended(20, 18);

    // Chụm ngón cái & trỏ chuẩn hóa theo bề rộng lòng bàn tay
    const palmScale = Math.max(0.06, dist2(lm[0], lm[9]));
    const pinchRatio = dist2(lm[4], lm[8]) / palmScale;

    if (!this.isPinching && pinchRatio < 0.36) {
      this.isPinching = true;
    } else if (this.isPinching && pinchRatio > 0.56) {
      this.isPinching = false;
    }

    if (this.isPinching) return 'pinch';
    if (indexUp && middleUp && !ringUp && !pinkyUp) return 'victory';
    if (indexUp && middleUp && ringUp && pinkyUp) return 'open';
    return 'none';
  }

  detect(nowMs, dt) {
    const s = this.state;
    s.shakeTriggered = false;
    s.victoryTriggered = false;

    if (this.victoryCooldown > 0) this.victoryCooldown -= dt;

    if (!this.active || !this.landmarker || this.video.readyState < 2) {
      s.detected = false;
      return s;
    }

    if (this.video.currentTime === this.lastVideoTime) {
      return s;
    }
    this.lastVideoTime = this.video.currentTime;
    const detectDt = this.lastDetectMs ? Math.min(0.15, (nowMs - this.lastDetectMs) / 1000) : Math.max(dt, 0.033);
    this.lastDetectMs = nowMs;

    let result;
    try {
      result = this.landmarker.detectForVideo(this.video, nowMs);
    } catch {
      return s;
    }

    const w = this.canvas.clientWidth;
    const h = this.canvas.clientHeight;
    this.ctx.clearRect(0, 0, w, h);

    if (!result || !result.landmarks || result.landmarks.length === 0) {
      s.detected = false;
      s.pinching = false;
      s.gesture = 'none';
      this.isPinching = false;
      this.victoryHold = Math.max(0, this.victoryHold - dt * 2);
      return s;
    }

    const lm = result.landmarks[0];
    // Lật ngang tọa độ x để khớp với video gương (mirror)
    const mirrored = lm.map((p) => ({ x: 1 - p.x, y: p.y, z: p.z }));

    const thumb = mirrored[4];
    const index = mirrored[8];
    const rawX = (thumb.x + index.x) * 0.5;
    const rawY = (thumb.y + index.y) * 0.5;

    // Bộ lọc EMA giảm rung tay
    const alpha = 0.36;
    this.smoothedX += (rawX - this.smoothedX) * alpha;
    this.smoothedY += (rawY - this.smoothedY) * alpha;

    // Vận tốc ngang để phát hiện lắc tay
    const dx = this.smoothedX - this.prevX;
    this.prevX = this.smoothedX;
    this.velocityX = dx / Math.max(detectDt, 0.016);
    if (Math.abs(this.velocityX) > 1.35) {
      this.shakeAccum = Math.min(1, this.shakeAccum + detectDt * 3.8);
    } else {
      this.shakeAccum = Math.max(0, this.shakeAccum - detectDt * 2.2);
    }
    if (this.shakeAccum > 0.72 && nowMs - this.lastShakeTime > 1200) {
      s.shakeTriggered = true;
      this.lastShakeTime = nowMs;
      this.shakeAccum = 0;
    }

    const gesture = this._classifyGesture(lm);

    // Giữ cử chỉ Victory 0.75s để bật/tắt đèn cồn
    if (gesture === 'victory' && this.victoryCooldown <= 0) {
      this.victoryHold += detectDt;
      if (this.victoryHold >= 0.75) {
        s.victoryTriggered = true;
        this.victoryHold = 0;
        this.victoryCooldown = 1.4;
      }
    } else {
      this.victoryHold = Math.max(0, this.victoryHold - detectDt * 2.5);
    }

    // Ước lượng góc nghiêng lòng bàn tay
    const wrist = mirrored[0];
    const midMcp = mirrored[9];
    const roll = Math.atan2(midMcp.x - wrist.x, wrist.y - midMcp.y);

    s.detected = true;
    s.x = this.smoothedX;
    s.y = this.smoothedY;
    s.pinching = this.isPinching;
    s.gesture = gesture;
    s.roll = roll;

    this._drawOverlay(mirrored, w, h, s);
    return s;
  }

  _drawOverlay(lm, w, h, s) {
    const ctx = this.ctx;
    ctx.save();

    // Đường nối xương tay
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = s.pinching ? 'rgba(16, 185, 129, 0.78)' : 'rgba(34, 211, 238, 0.52)';
    ctx.beginPath();
    for (const [a, b] of HAND_CONNECTIONS) {
      ctx.moveTo(lm[a].x * w, lm[a].y * h);
      ctx.lineTo(lm[b].x * w, lm[b].y * h);
    }
    ctx.stroke();

    // Các khớp ngón tay
    for (let i = 0; i < lm.length; i++) {
      const px = lm[i].x * w;
      const py = lm[i].y * h;
      const isTip = i === 4 || i === 8 || i === 12;
      ctx.beginPath();
      ctx.arc(px, py, isTip ? 4.5 : 2.8, 0, Math.PI * 2);
      ctx.fillStyle = isTip ? (s.pinching ? '#34d399' : '#67e8f9') : 'rgba(255,255,255,0.65)';
      ctx.fill();
    }

    // Con trỏ vòng tròn tại điểm chụm ngón
    const cx = s.x * w;
    const cy = s.y * h;
    const radius = s.pinching ? 15 : 21;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.strokeStyle = s.pinching ? '#34d399' : '#22d3ee';
    ctx.lineWidth = s.pinching ? 3.2 : 2;
    ctx.stroke();

    if (s.pinching) {
      ctx.beginPath();
      ctx.arc(cx, cy, 6, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(52, 211, 153, 0.85)';
      ctx.fill();
    }

    // Vòng tiến trình bật/tắt đèn cồn khi giữ cử chỉ ✌
    if (this.victoryHold > 0.05) {
      const pct = Math.min(1, this.victoryHold / 0.75);
      ctx.beginPath();
      ctx.arc(cx, cy, 30, -Math.PI / 2, -Math.PI / 2 + pct * Math.PI * 2);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 4;
      ctx.stroke();
    }

    ctx.restore();
  }
}
