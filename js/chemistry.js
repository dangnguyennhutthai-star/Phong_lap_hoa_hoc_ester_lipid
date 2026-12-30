// Chương 1 Hóa học 12: Ester – Lipid
// Danh mục hóa chất, bộ mô phỏng phản ứng đa pha, thí nghiệm mẫu & dữ liệu phân tử 3D

export const REAGENTS = [
  // ===== KỆ CHÍNH (8 lọ: 4 trái, 4 phải) =====
  {
    id: 'ch3cooh',
    formula: 'CH₃COOH',
    shortLabel: 'CH3COOH',
    name: 'Axit axetic',
    iupac: 'Acetic acid',
    desc: 'Dung dịch không màu, mùi giấm chua',
    shelf: 'main',
    side: 'left',
    slot: 0,
    glassTint: 0xe6f4ff,
    isAmber: false,
    capColor: 0x3b82f6,
    labelAccent: '#2563eb',
    hazard: 'CORROSIVE',
    liquidColor: '#dff2ff',
    liquidOpacity: 0.42,
    pourVolume: 20,
    density: 1.05,
    viscosity: 0.35,
  },
  {
    id: 'c2h5oh',
    formula: 'C₂H₅OH',
    shortLabel: 'C2H5OH',
    name: 'Ancol etylic',
    iupac: 'Ethanol 96°',
    desc: 'Lỏng không màu, dễ bay hơi, mùi cồn',
    shelf: 'main',
    side: 'left',
    slot: 1,
    glassTint: 0xeefbf8,
    isAmber: false,
    capColor: 0x10b981,
    labelAccent: '#059669',
    hazard: 'FLAMMABLE',
    liquidColor: '#e6fcf7',
    liquidOpacity: 0.34,
    pourVolume: 20,
    density: 0.79,
    viscosity: 0.25,
  },
  {
    id: 'h2so4',
    formula: 'H₂SO₄ đặc',
    shortLabel: 'H2SO4 đ',
    name: 'Axit sunfuric đặc',
    iupac: 'Xúc tác · hút nước',
    desc: 'Chất lỏng sánh, háo nước, ăn mòn mạnh',
    shelf: 'main',
    side: 'left',
    slot: 2,
    glassTint: 0x9c5a18,
    isAmber: true,
    capColor: 0xb91c1c,
    labelAccent: '#dc2626',
    hazard: 'ACID',
    liquidColor: '#f3e5b8',
    liquidOpacity: 0.62,
    pourVolume: 8,
    density: 1.84,
    viscosity: 0.8,
  },
  {
    id: 'ethyl_acetate',
    formula: 'CH₃COOC₂H₅',
    shortLabel: 'Etyl axetat',
    name: 'Ethyl acetate',
    iupac: 'Ester no, đơn chức',
    desc: 'Không màu, mùi dứa/hoa quả, nổi trên nước',
    shelf: 'main',
    side: 'left',
    slot: 3,
    glassTint: 0xf4faff,
    isAmber: false,
    capColor: 0x06b6d4,
    labelAccent: '#0891b2',
    hazard: 'ESTER',
    liquidColor: '#e2f7ff',
    liquidOpacity: 0.38,
    pourVolume: 20,
    density: 0.9,
    viscosity: 0.25,
  },
  {
    id: 'naoh',
    formula: 'NaOH 40%',
    shortLabel: 'NaOH',
    name: 'Natri hiđroxit',
    iupac: 'Dung dịch kiềm mạnh',
    desc: 'Dung dịch trong suốt, nhờn tay, ăn mòn da',
    shelf: 'main',
    side: 'right',
    slot: 0,
    glassTint: 0xf1f5f9,
    isAmber: false,
    capColor: 0xe2e8f0,
    labelAccent: '#475569',
    hazard: 'BASE',
    liquidColor: '#e8eef5',
    liquidOpacity: 0.48,
    pourVolume: 25,
    density: 1.35,
    viscosity: 0.45,
  },
  {
    id: 'tristearin',
    formula: '(C₁₇H₃₅COO)₃C₃H₅',
    shortLabel: 'Tristearin',
    name: 'Mỡ động vật (Tristearin)',
    iupac: 'Chất béo no',
    desc: 'Triglixerit no, màu trắng ngà sánh đặc',
    shelf: 'main',
    side: 'right',
    slot: 1,
    glassTint: 0xfaf7ef,
    isAmber: false,
    capColor: 0xd97706,
    labelAccent: '#b45309',
    hazard: 'LIPID',
    liquidColor: '#f6edd4',
    liquidOpacity: 0.88,
    pourVolume: 22,
    density: 0.86,
    viscosity: 0.92,
  },
  {
    id: 'triolein',
    formula: '(C₁₇H₃₃COO)₃C₃H₅',
    shortLabel: 'Triolein',
    name: 'Dầu thực vật (Triolein)',
    iupac: 'Chất béo không no',
    desc: 'Màu vàng óng, chứa liên kết đôi C=C',
    shelf: 'main',
    side: 'right',
    slot: 2,
    glassTint: 0xfdf8e8,
    isAmber: false,
    capColor: 0xeab308,
    labelAccent: '#ca8a04',
    hazard: 'LIPID',
    liquidColor: '#f5b82e',
    liquidOpacity: 0.78,
    pourVolume: 22,
    density: 0.91,
    viscosity: 0.75,
  },
  {
    id: 'br2',
    formula: 'Br₂ (aq)',
    shortLabel: 'Nước Brom',
    name: 'Dung dịch Brom',
    iupac: 'Thuốc thử nối đôi C=C',
    desc: 'Màu vàng nâu cam, nhận biết chất béo không no',
    shelf: 'main',
    side: 'right',
    slot: 3,
    glassTint: 0x8a4710,
    isAmber: true,
    capColor: 0x9a3412,
    labelAccent: '#c2410c',
    hazard: 'TOXIC',
    liquidColor: '#d96b14',
    liquidOpacity: 0.84,
    pourVolume: 15,
    density: 1.12,
    viscosity: 0.35,
  },

  // ===== KỆ MỞ RỘNG (4 lọ: 2 trái, 2 phải) =====
  {
    id: 'nacl',
    formula: 'NaCl bão hòa',
    shortLabel: 'NaCl bh',
    name: 'Natri clorua bão hòa',
    iupac: 'Dung dịch tách lớp',
    desc: 'Tăng khối lượng riêng lớp nước, đẩy xà phòng/ester nổi lên',
    shelf: 'extra',
    side: 'left',
    slot: 1,
    glassTint: 0xeef8ff,
    isAmber: false,
    capColor: 0x0ea5e9,
    labelAccent: '#0284c7',
    hazard: 'SALT',
    liquidColor: '#dbeafe',
    liquidOpacity: 0.5,
    pourVolume: 25,
    density: 1.2,
    viscosity: 0.35,
  },
  {
    id: 'h2o',
    formula: 'H₂O',
    shortLabel: 'Nước cất',
    name: 'Nước cất tinh khiết',
    iupac: 'Dung môi phân cực',
    desc: 'Không màu, kiểm chứng độ tan và phân lớp của ester/lipid',
    shelf: 'extra',
    side: 'left',
    slot: 2,
    glassTint: 0xecfeff,
    isAmber: false,
    capColor: 0x38bdf8,
    labelAccent: '#0369a1',
    hazard: 'SAFE',
    liquidColor: '#cceeff',
    liquidOpacity: 0.36,
    pourVolume: 25,
    density: 1.0,
    viscosity: 0.25,
  },
  {
    id: 'cuoh2',
    formula: 'Cu(OH)₂',
    shortLabel: 'Cu(OH)2',
    name: 'Đồng(II) hiđroxit',
    iupac: 'Nhận biết glycerol',
    desc: 'Kết tủa xanh lam lơ, tạo phức xanh thẫm với glycerol',
    shelf: 'extra',
    side: 'right',
    slot: 1,
    glassTint: 0xe8f6ff,
    isAmber: false,
    capColor: 0x1d4ed8,
    labelAccent: '#1d4ed8',
    hazard: 'TEST',
    liquidColor: '#38bdf8',
    liquidOpacity: 0.88,
    pourVolume: 15,
    density: 1.08,
    viscosity: 0.65,
  },
  {
    id: 'glycerol',
    formula: 'C₃H₅(OH)₃',
    shortLabel: 'Glycerol',
    name: 'Glycerol (Glixerol)',
    iupac: 'Ancol 3 chức',
    desc: 'Chất lỏng sánh không màu, vị ngọt, tan vô hạn trong nước',
    shelf: 'extra',
    side: 'right',
    slot: 2,
    glassTint: 0xf4f9ff,
    isAmber: false,
    capColor: 0x0d9488,
    labelAccent: '#0f766e',
    hazard: 'SAFE',
    liquidColor: '#e0f7f4',
    liquidOpacity: 0.56,
    pourVolume: 20,
    density: 1.26,
    viscosity: 0.88,
  },
];

export const REAGENT_MAP = Object.fromEntries(REAGENTS.map((r) => [r.id, r]));

// Danh sách thí nghiệm mẫu chuẩn Chương 1 Hóa 12
export const EXPERIMENTS = [
  {
    id: 'esterification',
    title: 'Điều chế Ethyl acetate',
    tag: 'Cần đun t°',
    tagType: 'heat',
    summary: 'CH₃COOH + C₂H₅OH + H₂SO₄ đặc',
    steps: [
      { id: 'add_ch3cooh', text: 'Rót Axit axetic (CH₃COOH)', check: (s) => has(s, 'ch3cooh') },
      { id: 'add_c2h5oh', text: 'Rót Ancol etylic (C₂H₅OH)', check: (s) => has(s, 'c2h5oh') },
      { id: 'add_h2so4', text: 'Thêm xúc tác H₂SO₄ đặc', check: (s) => has(s, 'h2so4') },
      { id: 'heat', text: 'Bật đèn cồn đun nóng (t°)', check: (s) => s.heating || s.completedReactions.has('esterification') },
      { id: 'nacl_opt', text: 'Tùy chọn: Thêm NaCl bh (kệ mở rộng) để tách lớp rõ hơn', check: (s) => has(s, 'nacl'), optional: true },
    ],
  },
  {
    id: 'alkaline_hydrolysis',
    title: 'Xà phòng hóa Ester',
    tag: 'Cần đun t°',
    tagType: 'heat',
    summary: 'CH₃COOC₂H₅ + NaOH',
    steps: [
      { id: 'add_ester', text: 'Rót Ethyl acetate (CH₃COOC₂H₅)', check: (s) => has(s, 'ethyl_acetate') },
      { id: 'add_naoh', text: 'Rót dung dịch NaOH 40%', check: (s) => has(s, 'naoh') },
      { id: 'heat', text: 'Đun nóng đến khi dung dịch đồng nhất', check: (s) => s.heating || s.completedReactions.has('alkaline_hydrolysis') },
    ],
  },
  {
    id: 'acid_hydrolysis',
    title: 'Thủy phân Ester (Axit)',
    tag: 'Thuận nghịch',
    tagType: 'heat',
    summary: 'CH₃COOC₂H₅ + H₂SO₄ đặc',
    steps: [
      { id: 'add_ester', text: 'Rót Ethyl acetate (CH₃COOC₂H₅)', check: (s) => has(s, 'ethyl_acetate') },
      { id: 'add_h2so4', text: 'Thêm dung dịch H₂SO₄ đặc', check: (s) => has(s, 'h2so4') },
      { id: 'heat', text: 'Đun nóng để quan sát cân bằng 2 lớp', check: (s) => s.heating || s.completedReactions.has('acid_hydrolysis') },
    ],
  },
  {
    id: 'soap_making',
    title: 'Xà phòng hóa Chất béo',
    tag: 'Cần đun t°',
    tagType: 'heat',
    summary: 'Tristearin / Triolein + NaOH',
    steps: [
      { id: 'add_fat', text: 'Rót Tristearin (mỡ) hoặc Triolein (dầu)', check: (s) => has(s, 'tristearin') || has(s, 'triolein') },
      { id: 'add_naoh', text: 'Rót dung dịch NaOH 40%', check: (s) => has(s, 'naoh') },
      { id: 'heat', text: 'Đun nóng & lắc nhẹ tạo hỗn hợp sánh', check: (s) => s.heating || s.completedReactions.has('saponification_fat') },
      { id: 'add_nacl', text: 'Chuyển Kệ mở rộng → rót NaCl bão hòa tách xà phòng', check: (s) => has(s, 'nacl') },
    ],
  },
  {
    id: 'bromine_test',
    title: 'Thử nối đôi C=C (Br₂)',
    tag: 'Nhiệt độ thường',
    tagType: 'cold',
    summary: 'Triolein + Br₂ (mất màu)',
    steps: [
      { id: 'add_triolein', text: 'Rót Dầu thực vật (Triolein)', check: (s) => has(s, 'triolein') },
      { id: 'add_br2', text: 'Rót Nước Brom (Br₂) màu vàng cam', check: (s) => has(s, 'br2') },
      { id: 'wait', text: 'Quan sát mất màu (so sánh thử với Tristearin!)', check: (s) => s.completedReactions.has('bromine_triolein') },
    ],
  },
  {
    id: 'glycerol_test',
    title: 'Nhận biết Glycerol',
    tag: 'Phức xanh thẫm',
    tagType: 'cold',
    summary: 'Glycerol + Cu(OH)₂',
    steps: [
      { id: 'src', text: 'Có Glycerol (Kệ mở rộng) hoặc vừa xà phòng hóa chất béo', check: (s) => has(s, 'glycerol') || s.products.has('glycerol') },
      { id: 'add_cu', text: 'Chuyển Kệ mở rộng → rót Cu(OH)₂ xanh lam lơ', check: (s) => has(s, 'cuoh2') },
    ],
  },
];

function has(state, id) {
  return (state.contents[id] || 0) > 0.5;
}

// Helper blend two hex colors
function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const n = parseInt(clean, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function rgbToHex({ r, g, b }) {
  const c = (v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0');
  return `#${c(r)}${c(g)}${c(b)}`;
}

export function lerpColor(hexA, hexB, t) {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  const k = Math.max(0, Math.min(1, t));
  return rgbToHex({
    r: a.r + (b.r - a.r) * k,
    g: a.g + (b.g - a.g) * k,
    b: a.b + (b.b - a.b) * k,
  });
}

/**
 * Đánh giá phản ứng hiện tại trong cốc & trả về trạng thái hiển thị 3D + thông tin SGK
 */
export function evaluateReaction(state) {
  const c = state.contents;
  const totalVol = Object.values(c).reduce((a, b) => a + b, 0);

  if (totalVol < 1) {
    return {
      activeId: null,
      status: 'idle',
      name: 'Cốc phản ứng đang trống',
      equation: 'Hãy chọn thí nghiệm mẫu hoặc tự pha hóa chất',
      phenomenon: 'Chụm ngón tay (hoặc kéo chuột) vào bất kỳ lọ hóa chất nào rồi đưa lên trên cốc ở giữa để rót.',
      hint: '',
      requiresHeat: false,
      canProgress: false,
      visual: {
        bottomColor: '#d0efff',
        bottomOpacity: 0.4,
        topLayer: null,
        soapLayer: 0,
        bubbles: false,
        aroma: false,
        sparkle: false,
        phaseLabel: 'Trống',
      },
    };
  }

  const hasCh3cooh = has(state, 'ch3cooh');
  const hasC2h5oh = has(state, 'c2h5oh');
  const hasH2so4 = has(state, 'h2so4');
  const hasEster = has(state, 'ethyl_acetate');
  const hasNaoh = has(state, 'naoh');
  const hasTristearin = has(state, 'tristearin');
  const hasTriolein = has(state, 'triolein');
  const hasBr2 = has(state, 'br2');
  const hasNacl = has(state, 'nacl');
  const hasH2o = has(state, 'h2o');
  const hasCuoh2 = has(state, 'cuoh2');
  const hasGlycerol = has(state, 'glycerol') || state.products.has('glycerol');

  // 1) NHẬN BIẾT GLYCEROL BẰNG Cu(OH)2 (ưu tiên nếu đã có glycerol hoặc sản phẩm sau xà phòng hóa)
  if (hasGlycerol && hasCuoh2) {
    const p = state.reactionProgress['glycerol_cu'] ?? 0;
    const done = p >= 0.99;
    return {
      activeId: 'glycerol_cu',
      status: done ? 'complete' : 'active',
      name: 'Phản ứng tạo phức Đồng–Glycerol',
      equation: '2C₃H₅(OH)₃ + Cu(OH)₂ → [C₃H₅(OH)₂O]₂Cu + 2H₂O',
      phenomenon: done
        ? 'Kết tủa Cu(OH)₂ xanh lam lơ đã tan hoàn toàn, tạo dung dịch màu xanh lam thẫm đặc trưng — chứng minh có nhóm -OH liền kề trong glycerol!'
        : 'Kết tủa Cu(OH)₂ xanh lam lơ đang tan dần và chuyển sang màu xanh lam thẫm...',
      hint: state.heating ? '' : 'Phản ứng xảy ra ngay ở nhiệt độ thường. Lắc cốc để tan nhanh hơn!',
      requiresHeat: false,
      canProgress: true,
      speed: 0.42,
      produces: ['complex_cu_glycerol'],
      visual: {
        bottomColor: lerpColor('#38bdf8', '#1d4ed8', 0.25 + p * 0.75),
        bottomOpacity: 0.88,
        topLayer: hasTristearin || hasTriolein ? { color: '#fef9e7', thickness: 0.14, opacity: 0.72 } : null,
        soapLayer: state.products.has('soap') && hasNacl ? 0.26 : 0,
        bubbles: state.heating && state.temp > 68,
        aroma: false,
        sparkle: done,
        phaseLabel: done ? 'Phức xanh thẫm' : 'Đang hòa tan',
      },
    };
  }

  // 2) CỘNG BROM: Triolein + Br2 (không no → mất màu)
  if (hasTriolein && hasBr2) {
    const p = state.reactionProgress['bromine_triolein'] ?? 0;
    const done = p >= 0.99;
    return {
      activeId: 'bromine_triolein',
      status: done ? 'complete' : 'active',
      name: 'Phản ứng cộng Brom của chất béo không no',
      equation: '(C₁₇H₃₃COO)₃C₃H₅ + 3Br₂ → (C₁₇H₃₃Br₂COO)₃C₃H₅',
      phenomenon: done
        ? 'Nước Brom đã mất màu vàng nâu hoàn toàn! Chứng tỏ gốc axit oleic trong Triolein có liên kết đôi C=C.'
        : 'Nước Brom màu vàng nâu đang nhạt màu dần khi phản ứng cộng vào liên kết đôi C=C của Triolein...',
      hint: done ? '' : 'Lắc nhẹ cốc để dầu và nước Brom tiếp xúc tốt hơn.',
      requiresHeat: false,
      canProgress: true,
      speed: 0.34,
      produces: ['brominated_lipid'],
      visual: {
        bottomColor: lerpColor('#d96b14', '#f4ebd0', p),
        bottomOpacity: 0.82 - p * 0.22,
        topLayer: {
          color: lerpColor('#f59e0b', '#f8efd4', p),
          thickness: 0.36,
          opacity: 0.82,
        },
        soapLayer: 0,
        bubbles: false,
        aroma: false,
        sparkle: done,
        phaseLabel: done ? 'Br₂ mất màu' : 'Đang nhạt màu',
      },
    };
  }

  // 3) SO SÁNH: Tristearin + Br2 (no → KHÔNG phản ứng)
  if (hasTristearin && hasBr2 && !hasTriolein) {
    return {
      activeId: 'bromine_tristearin',
      status: 'no-rx',
      name: 'Không xảy ra phản ứng với Brom',
      equation: '(C₁₇H₃₅COO)₃C₃H₅ + Br₂ ↛ Không phản ứng',
      phenomenon: 'Nước Brom vẫn giữ nguyên màu vàng nâu cam. Vì Tristearin là chất béo no (chỉ có liên kết đơn C–C), không làm mất màu dung dịch Br₂.',
      hint: 'Mẹo: Rửa cốc rồi thử thay bằng Triolein (dầu thực vật) để thấy sự khác biệt!',
      requiresHeat: false,
      canProgress: false,
      visual: {
        bottomColor: '#d96b14',
        bottomOpacity: 0.86,
        topLayer: { color: '#f6edd4', thickness: 0.34, opacity: 0.9 },
        soapLayer: 0,
        bubbles: false,
        aroma: false,
        sparkle: false,
        phaseLabel: 'Không mất màu',
      },
    };
  }

  // 4) XÀ PHÒNG HÓA CHẤT BÉO (Tristearin hoặc Triolein + NaOH)
  if ((hasTristearin || hasTriolein) && hasNaoh) {
    const p = state.reactionProgress['saponification_fat'] ?? 0;
    const done = p >= 0.99;
    const fatName = hasTristearin ? 'Tristearin' : 'Triolein';
    const eq = hasTristearin
      ? '(C₁₇H₃₅COO)₃C₃H₅ + 3NaOH →[t°] 3C₁₇H₃₅COONa + C₃H₅(OH)₃'
      : '(C₁₇H₃₃COO)₃C₃H₅ + 3NaOH →[t°] 3C₁₇H₃₃COONa + C₃H₅(OH)₃';

    const soapThickness = hasNacl
      ? (done ? 0.34 : 0.08 + p * 0.22)
      : (done ? 0.14 : p * 0.08);

    const canRun = state.heating && state.temp >= 52;
    return {
      activeId: 'saponification_fat',
      status: done ? 'complete' : canRun ? 'active' : 'idle',
      name: `Xà phòng hóa ${fatName}`,
      equation: eq,
      phenomenon: done
        ? hasNacl
          ? 'Tuyệt vời! Sau khi thêm NaCl bão hòa, lớp xà phòng màu trắng ngà (muối natri của axit béo) đã nổi tách hẳn lên trên, lớp dưới chứa glycerol và muối!'
          : 'Phản ứng tạo hỗn hợp sánh đặc màu trắng sữa (xà phòng + glycerol). Hãy rót thêm NaCl bão hòa (trong Kệ mở rộng) để tách bánh xà phòng nổi lên!'
        : canRun
          ? 'Hỗn hợp đang sôi nhẹ, lớp chất béo chuyển dần thành xà phòng trắng mịn sánh đặc...'
          : 'Chất béo không tan trong kiềm nên đang nổi váng phía trên. Hãy bật đèn cồn Đun nóng (t°) để xà phòng hóa!',
      hint: !state.heating
        ? 'Nhấn "Đun nóng (t°)" hoặc giơ 2 ngón tay ✌ để đun sôi cách thủy.'
        : done && !hasNacl
          ? 'Mở "Kệ mở rộng" → đổ thêm NaCl bão hòa để kết tủa xà phòng, hoặc đổ Cu(OH)₂ để nhận biết glycerol!'
          : '',
      requiresHeat: true,
      canProgress: canRun,
      speed: 0.26,
      produces: ['soap', 'glycerol'],
      visual: {
        bottomColor: hasNacl && done ? '#dbeafe' : lerpColor('#e5ecf2', '#f7f3e8', p),
        bottomOpacity: hasNacl && done ? 0.56 : 0.72 + p * 0.18,
        topLayer: hasNacl && done
          ? null
          : {
              color: hasTristearin ? lerpColor('#f6edd4', '#fffdf5', p) : lerpColor('#f5b82e', '#f8f2d8', p),
              thickness: Math.max(0.12, 0.34 - p * 0.2),
              opacity: 0.88,
            },
        soapLayer: soapThickness,
        bubbles: canRun || (state.heating && state.temp > 62),
        aroma: false,
        sparkle: done,
        phaseLabel: done ? (hasNacl ? 'Xà phòng nổi' : 'Hỗn hợp xà phòng') : canRun ? 'Đang xà phòng hóa' : 'Tách 2 lớp',
      },
    };
  }

  // 5) ĐIỀU CHẾ ESTER (CH3COOH + C2H5OH + H2SO4 đặc + t°)
  if (hasCh3cooh && hasC2h5oh) {
    if (!hasH2so4) {
      return {
        activeId: 'ester_missing_cat',
        status: 'no-rx',
        name: 'Thiếu chất xúc tác H₂SO₄ đặc',
        equation: 'CH₃COOH + C₂H₅OH ⇌[H₂SO₄ đặc, t°] CH₃COOC₂H₅ + H₂O',
        phenomenon: 'Hai chất lỏng đang hòa tan vào nhau nhưng phản ứng xảy ra cực kỳ chậm nếu thiếu H₂SO₄ đặc.',
        hint: 'Hãy lấy lọ H₂SO₄ đặc (màu nâu hổ phách, bên trái) đổ thêm vào cốc để làm xúc tác và hút nước!',
        requiresHeat: true,
        canProgress: false,
        visual: {
          bottomColor: '#e2f3ff',
          bottomOpacity: 0.42,
          topLayer: null,
          soapLayer: 0,
          bubbles: state.heating && state.temp > 70,
          aroma: false,
          sparkle: false,
          phaseLabel: 'Đồng nhất (chậm)',
        },
      };
    }

    const p = state.reactionProgress['esterification'] ?? 0;
    const done = p >= 0.99;
    const canRun = state.heating && state.temp >= 50;
    return {
      activeId: 'esterification',
      status: done ? 'complete' : canRun ? 'active' : 'idle',
      name: 'Phản ứng Este hóa (Điều chế Ethyl acetate)',
      equation: 'CH₃COOH + C₂H₅OH ⇌[H₂SO₄ đặc, t°] CH₃COOC₂H₅ + H₂O',
      phenomenon: done
        ? hasNacl
          ? 'Đã tạo Ethyl acetate có mùi thơm hoa quả! Dung dịch NaCl bão hòa giúp lớp ester không màu tách nổi rõ rệt trên mặt nước.'
          : 'Đã tạo lớp chất lỏng không màu nhẹ hơn nước (Ethyl acetate) nổi lên mặt thoáng, tỏa mùi thơm dứa chín dễ chịu!'
        : canRun
          ? 'Hỗn hợp sôi lăn tăn, các giọt Ethyl acetate đang hình thành và tách dần lên trên...'
          : 'Đã đủ axit, ancol và xúc tác H₂SO₄ đặc. Hãy bật đèn cồn Đun nóng (t°) để phản ứng xảy ra!',
      hint: !state.heating
        ? 'Nhấn "Đun nóng (t°)" để bắt đầu quá trình este hóa (cân bằng khoảng 65–75°C).'
        : done && !hasNacl
          ? 'Thử rót thêm NaCl bão hòa (Kệ mở rộng) để lớp ester tách nổi rõ hơn!'
          : '',
      requiresHeat: true,
      canProgress: canRun,
      speed: 0.28,
      produces: ['ethyl_acetate', 'h2o'],
      visual: {
        bottomColor: hasNacl ? '#d5ebff' : '#f1edd8',
        bottomOpacity: hasNacl ? 0.52 : 0.44,
        topLayer: p > 0.12
          ? {
              color: '#e8fbff',
              thickness: 0.08 + p * (hasNacl ? 0.28 : 0.19),
              opacity: 0.56,
            }
          : null,
        soapLayer: 0,
        bubbles: canRun || (state.heating && state.temp > 62),
        aroma: p > 0.45,
        sparkle: done,
        phaseLabel: done ? 'Tách lớp Ester' : canRun ? 'Đang tạo Ester' : 'Chờ đun nóng',
      },
    };
  }

  // 6) XÀ PHÒNG HÓA ESTER (Ethyl acetate + NaOH + t°)
  if (hasEster && hasNaoh) {
    const p = state.reactionProgress['alkaline_hydrolysis'] ?? 0;
    const done = p >= 0.99;
    const canRun = state.heating && state.temp >= 50;
    return {
      activeId: 'alkaline_hydrolysis',
      status: done ? 'complete' : canRun ? 'active' : 'idle',
      name: 'Thủy phân Ester trong môi trường kiềm',
      equation: 'CH₃COOC₂H₅ + NaOH →[t°] CH₃COONa + C₂H₅OH',
      phenomenon: done
        ? 'Lớp ester đã biến mất hoàn toàn! Dung dịch trở nên đồng nhất trong suốt vì muối CH₃COONa và ancol C₂H₅OH đều tan tốt trong nước.'
        : canRun
          ? 'Lớp Ethyl acetate phía trên đang mỏng dần khi bị xà phòng hóa bởi NaOH...'
          : 'Ban đầu ester không tan trong dung dịch NaOH nên tách thành 2 lớp rõ rệt. Hãy bật Đun nóng (t°)!',
      hint: !state.heating ? 'Nhấn "Đun nóng (t°)" để thủy phân một chiều tạo dung dịch đồng nhất.' : '',
      requiresHeat: true,
      canProgress: canRun,
      speed: 0.3,
      produces: ['ch3coona', 'c2h5oh'],
      visual: {
        bottomColor: '#e6f2fa',
        bottomOpacity: 0.42,
        topLayer: p < 0.96
          ? {
              color: '#dcf7ff',
              thickness: Math.max(0.02, 0.3 * (1 - p)),
              opacity: 0.56 * (1 - p * 0.7),
            }
          : null,
        soapLayer: 0,
        bubbles: canRun,
        aroma: p < 0.6,
        sparkle: done,
        phaseLabel: done ? 'Đồng nhất 1 lớp' : canRun ? 'Lớp ester giảm' : 'Phân 2 lớp',
      },
    };
  }

  // 7) THỦY PHÂN ESTER TRONG MÔI TRƯỜNG AXIT (Thuận nghịch)
  if (hasEster && hasH2so4) {
    const p = state.reactionProgress['acid_hydrolysis'] ?? 0;
    const done = p >= 0.99;
    const canRun = state.heating && state.temp >= 50;
    return {
      activeId: 'acid_hydrolysis',
      status: done ? 'complete' : canRun ? 'active' : 'idle',
      name: 'Thủy phân Ester trong môi trường axit',
      equation: 'CH₃COOC₂H₅ + H₂O ⇌[H₂SO₄, t°] CH₃COOH + C₂H₅OH',
      phenomenon: done
        ? 'Phản ứng thuận nghịch đạt cân bằng: thể tích lớp ester phía trên giảm đi nhưng KHÔNG biến mất hoàn toàn — dung dịch vẫn phân 2 lớp.'
        : canRun
          ? 'Đang thủy phân thuận nghịch, lớp ester trên mặt mỏng dần...'
          : 'Ester nổi trên lớp dung dịch axit thành 2 lớp. Đun nóng để quan sát đặc trưng phản ứng thuận nghịch!',
      hint: !state.heating ? 'Nhấn "Đun nóng (t°)" để so sánh với thủy phân trong môi trường kiềm.' : '',
      requiresHeat: true,
      canProgress: canRun,
      speed: 0.28,
      produces: ['ch3cooh', 'c2h5oh'],
      visual: {
        bottomColor: '#f3ebd0',
        bottomOpacity: 0.52,
        topLayer: {
          color: '#e0f7ff',
          thickness: 0.32 - p * 0.14,
          opacity: 0.58,
        },
        soapLayer: 0,
        bubbles: canRun,
        aroma: true,
        sparkle: done,
        phaseLabel: done ? 'Cân bằng 2 lớp' : canRun ? 'Đang thủy phân' : 'Phân 2 lớp',
      },
    };
  }

  // 8) Ester + Nước / NaCl bão hòa → Phân lớp rõ rệt
  if (hasEster && (hasH2o || hasNacl)) {
    return {
      activeId: 'ester_water',
      status: 'no-rx',
      name: 'Ester ít tan — Phân tách 2 lớp',
      equation: 'CH₃COOC₂H₅ (lỏng, d = 0,90) nổi trên lớp nước (d ≥ 1,00)',
      phenomenon: hasNacl
        ? 'Dung dịch NaCl bão hòa có khối lượng riêng lớn làm Ethyl acetate tách nổi cực kỳ rõ nét phía trên!'
        : 'Ethyl acetate ít tan trong nước và nhẹ hơn nước nên nổi thành lớp riêng biệt phía trên.',
      hint: 'Đổ thêm NaOH hoặc H₂SO₄ đặc rồi đun nóng để thực hiện phản ứng thủy phân ester.',
      requiresHeat: false,
      canProgress: false,
      visual: {
        bottomColor: hasNacl ? '#d5eaff' : '#cceeff',
        bottomOpacity: 0.44,
        topLayer: { color: '#e6faff', thickness: 0.34, opacity: 0.6 },
        soapLayer: 0,
        bubbles: state.heating && state.temp > 70,
        aroma: true,
        sparkle: false,
        phaseLabel: 'Tách 2 lớp',
      },
    };
  }

  // 9) Chất béo + Nước → Nổi váng
  if ((hasTristearin || hasTriolein) && (hasH2o || hasNacl)) {
    return {
      activeId: 'lipid_water',
      status: 'no-rx',
      name: 'Chất béo không tan trong nước',
      equation: 'Lipid nhẹ hơn nước (d ≈ 0,86–0,91) → nổi trên mặt nước',
      phenomenon: 'Chất béo kị nước nên tách hẳn thành lớp dầu/mỡ ở phía trên. Thêm NaOH và đun nóng để làm xà phòng!',
      hint: 'Rót thêm NaOH 40% rồi đun nóng để thực hiện phản ứng xà phòng hóa.',
      requiresHeat: false,
      canProgress: false,
      visual: {
        bottomColor: '#d0ecff',
        bottomOpacity: 0.42,
        topLayer: {
          color: hasTristearin ? '#f6edd4' : '#f5b82e',
          thickness: 0.34,
          opacity: 0.88,
        },
        soapLayer: 0,
        bubbles: false,
        aroma: false,
        sparkle: false,
        phaseLabel: 'Chất béo nổi',
      },
    };
  }

  // Mặc định: pha trộn đơn thuần theo khối lượng riêng
  const entries = Object.entries(c).filter(([, v]) => v > 0.5);
  entries.sort((a, b) => (REAGENT_MAP[b[0]]?.density || 1) - (REAGENT_MAP[a[0]]?.density || 1));
  const heaviest = REAGENT_MAP[entries[0][0]];
  const lightest = REAGENT_MAP[entries[entries.length - 1][0]];

  // Trộn màu nếu chỉ có 1 lớp đồng nhất
  let blended = heaviest.liquidColor;
  let totalWeight = c[entries[0][0]];
  for (let i = 1; i < entries.length; i++) {
    const [id, v] = entries[i];
    const r = REAGENT_MAP[id];
    blended = lerpColor(blended, r.liquidColor, v / (totalWeight + v));
    totalWeight += v;
  }

  const immisciblePair = (hasEster || hasTristearin || hasTriolein) && entries.length >= 2 && heaviest.id !== lightest.id;

  return {
    activeId: null,
    status: 'idle',
    name: entries.length === 1 ? `Đang chứa ${heaviest.name}` : 'Chưa có phản ứng đặc trưng',
    equation: entries.map(([id]) => REAGENT_MAP[id].formula).join(' + '),
    phenomenon: entries.length === 1
      ? `${heaviest.desc}. Hãy thêm hóa chất khác để tiến hành phản ứng!`
      : 'Hỗn hợp chưa tạo phản ứng chính trong Chương 1. Hãy kiểm tra gợi ý trong mục Thí nghiệm mẫu bên trái.',
    hint: '',
    requiresHeat: false,
    canProgress: false,
    visual: {
      bottomColor: immisciblePair ? heaviest.liquidColor : blended,
      bottomOpacity: Math.max(0.4, heaviest.liquidOpacity),
      topLayer: immisciblePair
        ? { color: lightest.liquidColor, thickness: 0.28, opacity: Math.max(0.55, lightest.liquidOpacity) }
        : null,
      soapLayer: 0,
      bubbles: state.heating && state.temp > 68,
      aroma: hasEster || hasC2h5oh,
      sparkle: false,
      phaseLabel: immisciblePair ? 'Phân 2 lớp' : entries.length === 1 ? heaviest.shortLabel : 'Hỗn hợp',
    },
  };
}

// Dữ liệu cấu trúc phân tử 3D (Ball-and-stick) cho modal Phân tử 3D
const ATOM_COLORS = {
  C: 0x374151,
  O: 0xef4444,
  H: 0xf1f5f9,
  Br: 0xb45309,
};
const ATOM_RADIUS = {
  C: 0.34,
  O: 0.3,
  H: 0.19,
  Br: 0.42,
};

export const MOLECULES = [
  {
    id: 'ethyl_acetate',
    name: 'Ethyl acetate',
    formula: 'CH₃COOC₂H₅',
    desc: 'Ester no, đơn chức, mạch hở. Có nhóm chức –COO– liên kết trực tiếp với gốc etyl (–C₂H₅).',
    atoms: [
      { el: 'C', pos: [-2.1, 0.2, 0] },      // 0 CH3
      { el: 'C', pos: [-0.8, -0.35, 0] },    // 1 C=O
      { el: 'O', pos: [-0.65, -1.55, 0] },   // 2 =O
      { el: 'O', pos: [0.25, 0.45, 0] },     // 3 -O-
      { el: 'C', pos: [1.55, -0.1, 0] },     // 4 CH2
      { el: 'C', pos: [2.65, 0.8, 0] },      // 5 CH3
      { el: 'H', pos: [-2.85, -0.5, 0.4] },  // 6
      { el: 'H', pos: [-2.2, 1.15, 0.5] },   // 7
      { el: 'H', pos: [-2.25, 0.4, -0.95] }, // 8
      { el: 'H', pos: [1.5, -0.8, 0.78] },   // 9
      { el: 'H', pos: [1.65, -0.8, -0.78] }, // 10
      { el: 'H', pos: [3.6, 0.35, 0] },      // 11
      { el: 'H', pos: [2.6, 1.45, 0.78] },   // 12
      { el: 'H', pos: [2.6, 1.45, -0.78] },  // 13
    ],
    bonds: [
      [0, 1, 1], [1, 2, 2], [1, 3, 1], [3, 4, 1], [4, 5, 1],
      [0, 6, 1], [0, 7, 1], [0, 8, 1],
      [4, 9, 1], [4, 10, 1],
      [5, 11, 1], [5, 12, 1], [5, 13, 1],
    ],
  },
  {
    id: 'acetic_acid',
    name: 'Axit axetic',
    formula: 'CH₃COOH',
    desc: 'Axit cacboxylic đơn chức, phản ứng với ancol tạo ester khi có H₂SO₄ đặc làm xúc tác.',
    atoms: [
      { el: 'C', pos: [-1.3, 0.1, 0] },
      { el: 'C', pos: [0.15, -0.1, 0] },
      { el: 'O', pos: [0.65, -1.25, 0] },
      { el: 'O', pos: [1.0, 0.95, 0] },
      { el: 'H', pos: [1.9, 0.7, 0] },
      { el: 'H', pos: [-1.6, 1.1, 0] },
      { el: 'H', pos: [-1.7, -0.4, 0.85] },
      { el: 'H', pos: [-1.7, -0.4, -0.85] },
    ],
    bonds: [
      [0, 1, 1], [1, 2, 2], [1, 3, 1], [3, 4, 1],
      [0, 5, 1], [0, 6, 1], [0, 7, 1],
    ],
  },
  {
    id: 'ethanol',
    name: 'Ancol etylic',
    formula: 'C₂H₅OH',
    desc: 'Ancol no đơn chức, dễ bay hơi, liên kết với axit axetic tạo ethyl acetate.',
    atoms: [
      { el: 'C', pos: [-1.5, -0.25, 0] },
      { el: 'C', pos: [-0.15, 0.4, 0] },
      { el: 'O', pos: [0.95, -0.45, 0] },
      { el: 'H', pos: [1.75, 0.05, 0] },
      { el: 'H', pos: [-2.3, 0.45, 0] },
      { el: 'H', pos: [-1.6, -0.85, 0.85] },
      { el: 'H', pos: [-1.6, -0.85, -0.85] },
      { el: 'H', pos: [-0.1, 1.05, 0.82] },
      { el: 'H', pos: [-0.1, 1.05, -0.82] },
    ],
    bonds: [
      [0, 1, 1], [1, 2, 1], [2, 3, 1],
      [0, 4, 1], [0, 5, 1], [0, 6, 1],
      [1, 7, 1], [1, 8, 1],
    ],
  },
  {
    id: 'glycerol',
    name: 'Glycerol',
    formula: 'C₃H₅(OH)₃',
    desc: 'Ancol 3 chức có 3 nhóm –OH liền kề, hòa tan Cu(OH)₂ tạo phức xanh lam thẫm.',
    atoms: [
      { el: 'C', pos: [-1.4, -0.15, 0] },
      { el: 'C', pos: [0, 0.45, 0] },
      { el: 'C', pos: [1.4, -0.15, 0] },
      { el: 'O', pos: [-1.55, -1.5, 0.2] },
      { el: 'O', pos: [0, 1.85, 0.15] },
      { el: 'O', pos: [1.55, -1.5, -0.2] },
      { el: 'H', pos: [-2.4, -1.75, 0.2] },
      { el: 'H', pos: [0.85, 2.2, 0.15] },
      { el: 'H', pos: [2.4, -1.75, -0.2] },
      { el: 'H', pos: [-2.1, 0.45, 0.6] },
      { el: 'H', pos: [-1.75, 0.1, -0.95] },
      { el: 'H', pos: [0, 0.15, -1.0] },
      { el: 'H', pos: [2.1, 0.45, -0.6] },
      { el: 'H', pos: [1.75, 0.1, 0.95] },
    ],
    bonds: [
      [0, 1, 1], [1, 2, 1],
      [0, 3, 1], [1, 4, 1], [2, 5, 1],
      [3, 6, 1], [4, 7, 1], [5, 8, 1],
      [0, 9, 1], [0, 10, 1], [1, 11, 1], [2, 12, 1], [2, 13, 1],
    ],
  },
  {
    id: 'fatty_saturated',
    name: 'Mạch béo no (Stearic)',
    formula: 'C₁₇H₃₅COOH (một phần)',
    desc: 'Gốc axit béo no chỉ chứa liên kết đơn C–C, duỗi thẳng → không làm mất màu Br₂.',
    atoms: [
      { el: 'O', pos: [-3.3, 0.95, 0] },
      { el: 'C', pos: [-2.4, 0.1, 0] },
      { el: 'O', pos: [-2.65, -1.05, 0] },
      { el: 'C', pos: [-1.05, 0.5, 0] },
      { el: 'C', pos: [0.1, -0.35, 0] },
      { el: 'C', pos: [1.35, 0.35, 0] },
      { el: 'C', pos: [2.5, -0.45, 0] },
      { el: 'C', pos: [3.75, 0.25, 0] },
    ],
    bonds: [
      [0, 1, 1], [1, 2, 2], [1, 3, 1], [3, 4, 1], [4, 5, 1], [5, 6, 1], [6, 7, 1],
    ],
  },
  {
    id: 'fatty_unsaturated',
    name: 'Mạch béo không no (Oleic)',
    formula: 'C₁₇H₃₃COOH (nối đôi C=C)',
    desc: 'Gốc axit béo không no có liên kết đôi cis C=C làm mạch gập khúc và cộng được Br₂ (mất màu).',
    atoms: [
      { el: 'O', pos: [-3.4, 0.85, 0] },
      { el: 'C', pos: [-2.5, 0.05, 0] },
      { el: 'O', pos: [-2.75, -1.05, 0] },
      { el: 'C', pos: [-1.15, 0.45, 0] },
      { el: 'C', pos: [0.05, -0.25, 0] }, // C=C start
      { el: 'C', pos: [1.35, -0.25, 0] }, // C=C end (cis bend!)
      { el: 'C', pos: [2.35, 0.75, 0.15] },
      { el: 'C', pos: [3.4, 1.5, 0.3] },
    ],
    bonds: [
      [0, 1, 1], [1, 2, 2], [1, 3, 1], [3, 4, 1], [4, 5, 2], [5, 6, 1], [6, 7, 1],
    ],
  },
];

export { ATOM_COLORS, ATOM_RADIUS };
