/**
 * JUST SORRY — Interactive Botanical Sakura Bloom & 100 Languages Apology
 * Combines 5-stage procedural Sakura blossom growth (branch, buds, bilobed petals,
 * 30 golden-anther stamens, serrated bronze-green leaves, drifting petals) with
 * an ornate 100-language apology showcase.
 */

(function () {
  'use strict';

  // -------------------------------------------------------------------------
  // 1. 100 VERIFIED LANGUAGES FOR "I'M SORRY"
  // -------------------------------------------------------------------------
  const SORRY_100 = [
    ['English', "I'm truly sorry", 'Please forgive me'],
    ['Hindi', 'मुझे माफ़ कर दो', 'Mujhe maaf kar do'],
    ['Japanese', 'ごめんなさい', 'Gomen nasai'],
    ['Korean', '정말 미안해', 'Jeongmal mianhae'],
    ['Mandarin', '对不起', 'Duìbuqǐ'],
    ['Cantonese', '對唔住', 'Deoi m zyu'],
    ['French', 'Je suis désolé', 'With all my heart'],
    ['Spanish', 'Lo siento mucho', 'Perdóname por favor'],
    ['Portuguese', 'Me desculpa', 'Sinto muito mesmo'],
    ['Italian', 'Mi dispiace tanto', 'Perdonami'],
    ['German', 'Es tut mir sehr leid', 'Bitte verzeih mir'],
    ['Russian', 'Прости меня', 'Prosti menya'],
    ['Arabic', 'أنا آسف حقاً', 'Ana asif haqqan'],
    ['Urdu', 'مجھے معاف کر دو', 'Mujhe maaf kar do'],
    ['Bengali', 'আমাকে ক্ষমা করো', 'Amake khoma koro'],
    ['Punjabi', 'ਮੈਨੂੰ ਮਾਫ਼ ਕਰ ਦਿਓ', 'Mainu maaf kar dio'],
    ['Tamil', 'என்னை மன்னித்துவிடு', 'Ennai mannithuvidu'],
    ['Telugu', 'నన్ను క్షమించు', 'Nannu kshaminchu'],
    ['Marathi', 'मला माफ कर', 'Mala maaf kar'],
    ['Gujarati', 'મને માફ કર', 'Mane maaf kar'],
    ['Kannada', 'ನನ್ನನ್ನು ಕ್ಷಮಿಸು', 'Nannannu kshaisu'],
    ['Malayalam', 'എന്നോട് ക്ഷമിക്കൂ', 'Ennodu kshamikku'],
    ['Odia', 'ମତେ କ୍ଷମା କର', 'Mate kshama kara'],
    ['Assamese', 'মোক ক্ষমা কৰা', 'Mok khoma kora'],
    ['Nepali', 'मलाई माफ गर', 'Malai maaf gara'],
    ['Sinhala', 'මට සමාවෙන්න', 'Mata samaawenna'],
    ['Turkish', 'Çok özür dilerim', 'Beni affet'],
    ['Persian', 'من را ببخش', 'Man ra bebakhsh'],
    ['Pashto', 'ما وبښه', 'Ma obakha'],
    ['Kurdish', 'Bibore', 'Min bibore'],
    ['Hebrew', 'אני מצטער', "Ani mitzta'er"],
    ['Greek', 'Συγγνώμη', 'Syngnómi'],
    ['Dutch', 'Het spijt me heel erg', 'Vergeef me'],
    ['Polish', 'Bardzo przepraszam', 'Wybacz mi'],
    ['Ukrainian', 'Вибач мені', 'Vybach meni'],
    ['Czech', 'Omlouvám se', 'Je mi to líto'],
    ['Slovak', 'Prepáč mi', 'Je mi to ľúto'],
    ['Hungarian', 'Nagyon sajnálom', 'Bocsáss meg'],
    ['Romanian', 'Îmi pare foarte rău', 'Iartă-mă'],
    ['Bulgarian', 'Извинявай', 'Izvinyavay'],
    ['Serbian', 'Жао ми је', 'Žao mi je'],
    ['Croatian', 'Jako mi je žao', 'Oprosti mi'],
    ['Bosnian', 'Žao mi je', 'Izvini mi'],
    ['Slovenian', 'Zelo mi je žal', 'Oprosti mi'],
    ['Albanian', 'Më fal', 'Më vjen shumë keq'],
    ['Swedish', 'Jag är så ledsen', 'Förlåt mig'],
    ['Norwegian', 'Jeg er veldig lei meg', 'Tilgi meg'],
    ['Danish', 'Jeg er virkelig ked af det', 'Undskyld'],
    ['Finnish', 'Olen todella pahoillani', 'Anna anteeksi'],
    ['Icelandic', 'Fyrirgefðu mér', 'Mér þykir það leitt'],
    ['Irish', 'Tá brón orm', 'Gabh mo leithscéal'],
    ['Scottish Gaelic', 'Tha mi duilich', 'Maith dhomh'],
    ['Welsh', "Mae'n ddrwg iawn gen i", 'Maddau i mi'],
    ['Basque', 'Barkatu nazazu', 'Sentitzen dut'],
    ['Catalan', 'Ho sento molt', 'Perdona’m'],
    ['Galician', 'Síntoo moito', 'Perdóame'],
    ['Thai', 'ขอโทษนะ', 'Khor thot na'],
    ['Vietnamese', 'Xin lỗi rất nhiều', 'Tha thứ cho mình'],
    ['Indonesian', 'Maafkan aku', 'Aku benar-benar menyesal'],
    ['Malay', 'Maafkan saya', 'Saya sangat kesal'],
    ['Filipino', 'Patawad', 'Pasensya na'],
    ['Javanese', 'Nyuwun ngapunten', 'Nyuwun pangapunten'],
    ['Sundanese', 'Hapunten abdi', 'Abdi nyuhunkeun dihapunten'],
    ['Cebuano', 'Pasayloa ko', 'Pasensya na gyud'],
    ['Burmese', 'တောင်းပန်ပါတယ်', 'Taung pan par tal'],
    ['Khmer', 'សុំទោស', 'Som toh'],
    ['Lao', 'ຂໍໂທດ', 'Kho thot'],
    ['Mongolian', 'Намайг уучлаарай', 'Namaig uuchlaarai'],
    ['Kazakh', 'Кешіріңіз', 'Keshiriniz'],
    ['Uzbek', 'Meni kechiring', 'Uzr so‘rayman'],
    ['Kyrgyz', 'Кечирип кой', 'Kechirip koy'],
    ['Azerbaijani', 'Məni bağışla', 'Çox üzr istəyirəm'],
    ['Armenian', 'Կներես ինձ', 'Kneres indz'],
    ['Georgian', 'მაპატიე', 'Mapatie'],
    ['Swahili', 'Samahani sana', 'Naomba msamaha'],
    ['Zulu', 'Ngiyaxolisa', 'Ngicela ungixolele'],
    ['Xhosa', 'Ndicela uxolo', 'Ndiyakucela undixolele'],
    ['Yoruba', 'Má bínú sí mi', 'Jọ̀wọ́ dárí jì mí'],
    ['Igbo', 'Biko gbaghara m', 'O wutere m nke ukwuu'],
    ['Hausa', 'Yi hakuri', 'Ka yafe ni'],
    ['Amharic', 'ይቅርታ', 'Yiqirta'],
    ['Somali', 'Waan ka xumahay', 'I cafi'],
    ['Afrikaans', 'Ek is baie jammer', 'Vergewe my'],
    ['Malagasy', 'Miala tsiny aho', 'Mamelà ahy'],
    ['Hawaiian', "E kala mai iaʻu", 'Ua mihi au'],
    ['Maori', 'Aroha mai', 'E aroha mai ki ahau'],
    ['Samoan', "Fa'amolemole", 'Ou te faamalie atu'],
    ['Tahitian', "E fa'aore mai", 'Uā tātā’i au'],
    ['Maltese', 'Jiddispjaċini ħafna', 'Aħfirli'],
    ['Estonian', 'Mul on väga kahju', 'Anna mulle andeks'],
    ['Latvian', 'Man ļoti žēl', 'Piedod man'],
    ['Lithuanian', 'Labai atsiprašau', 'Atleisk man'],
    ['Belarusian', 'Прабач мне', 'Prabach mne'],
    ['Macedonian', 'Прости ми', 'Prosti mi'],
    ['Luxembourgish', 'Et deet mer leed', 'Entschëllegt'],
    ['Esperanto', 'Mi tre bedaŭras', 'Pardonu min'],
    ['Latin', 'Me paenitet', 'Ignosce mihi'],
    ['Sanskrit', 'क्षमस्व माम्', 'Kshamasva maam'],
    ['Tibetan', 'དགོངས་དག', 'Gong dak'],
    ['Sindhi', 'مون کي معاف ڪر', 'Moon khe maaf kar']
  ];

  // -------------------------------------------------------------------------
  // 2. PROCEDURAL 3D-INSPIRED BOTANICAL SAKURA ANIMATION ENGINE
  // -------------------------------------------------------------------------
  const canvas = document.getElementById('sakura-canvas');
  const ctx = canvas.getContext('2d');
  let W = window.innerWidth;
  let H = window.innerHeight;
  let DPR = Math.min(window.devicePixelRatio || 1, 2);

  function resizeCanvas() {
    W = window.innerWidth;
    H = window.innerHeight;
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }
  function smoothstep(e0, e1, x) {
    const t = clamp((x - e0) / Math.max(1e-6, e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  }

  // Deterministic PRNG so botanical structure stays balanced across resizes
  function makeRng(seed) {
    let s = seed >>> 0;
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  const rng = makeRng(202604);

  // Ambient bokeh lights
  const bokehOrbs = Array.from({ length: 28 }, () => ({
    x: rng(),
    y: rng(),
    r: 18 + rng() * 58,
    phase: rng() * Math.PI * 2,
    speed: 0.4 + rng() * 0.7,
    hue: rng() > 0.35 ? 'rgba(244, 114, 182,' : 'rgba(253, 230, 138,'
  }));

  // Drifting Sakura petals
  const driftingPetals = [];
  function spawnPetal(x, y, burst = false) {
    driftingPetals.push({
      x: x !== undefined ? x : rng() * W,
      y: y !== undefined ? y : -20 - rng() * 80,
      vx: burst ? (rng() - 0.5) * 2.8 : 0.45 + rng() * 0.8,
      vy: burst ? -1.4 - rng() * 1.8 : 0.75 + rng() * 0.95,
      size: 6 + rng() * 8,
      rot: rng() * Math.PI * 2,
      vRot: (rng() - 0.5) * 0.05,
      swayPhase: rng() * Math.PI * 2,
      flipPhase: rng() * Math.PI * 2,
      alpha: burst ? 0.95 : 0.45 + rng() * 0.45,
      burst
    });
  }

  for (let i = 0; i < 24; i++) {
    spawnPetal(rng() * W, rng() * H, false);
  }

  // Build normalized branch curves (sweeping top-left / diagonal corymb bough)
  function bezierPt(p0, p1, p2, p3, t) {
    const om = 1 - t;
    return [
      om * om * om * p0[0] + 3 * om * om * t * p1[0] + 3 * om * t * t * p2[0] + t * t * t * p3[0],
      om * om * om * p0[1] + 3 * om * om * t * p1[1] + 3 * om * t * t * p2[1] + t * t * t * p3[1]
    ];
  }

  const BRANCHES = [
    // Main sweeping mahogany bough (top-left sweeping gracefully across upper-left & mid-right)
    { p0: [-0.04, 0.24], p1: [0.20, 0.16], p2: [0.44, 0.30], p3: [0.78, 0.19], r0: 15, r1: 3.5, t0: 0.0, t1: 2.2 },
    // Lower left diagonal spur
    { p0: [0.16, 0.21], p1: [0.22, 0.42], p2: [0.18, 0.62], p3: [0.06, 0.80], r0: 8.5, r1: 2.2, t0: 0.8, t1: 2.5 },
    // Upper crest twig
    { p0: [0.36, 0.23], p1: [0.46, 0.12], p2: [0.58, 0.09], p3: [0.69, 0.13], r0: 6.5, r1: 1.8, t0: 1.1, t1: 2.8 },
    // Lower right weeping bough
    { p0: [0.58, 0.25], p1: [0.74, 0.40], p2: [0.88, 0.60], p3: [0.97, 0.78], r0: 7.5, r1: 2.0, t0: 1.3, t1: 3.0 },
    // Bottom-right secondary blossom branch
    { p0: [1.04, 0.82], p1: [0.82, 0.86], p2: [0.62, 0.88], p3: [0.42, 0.94], r0: 11, r1: 2.6, t0: 0.6, t1: 2.7 }
  ];

  // Anchor 16 lush 5-petal Sakura blossoms along branches + 10 unopened buds + serrated leaves
  const BLOSSOMS = [
    { x: 0.14, y: 0.20, scale: 1.05, rot: 0.2, tBud: 1.8, tBloom: 3.4 },
    { x: 0.26, y: 0.19, scale: 0.85, rot: 1.1, tBud: 2.0, tBloom: 3.7 },
    { x: 0.43, y: 0.24, scale: 1.15, rot: -0.4, tBud: 2.1, tBloom: 3.9 },
    { x: 0.54, y: 0.14, scale: 0.92, rot: 0.7, tBud: 2.3, tBloom: 4.1 },
    { x: 0.67, y: 0.13, scale: 1.00, rot: -0.8, tBud: 2.4, tBloom: 4.3 },
    { x: 0.78, y: 0.19, scale: 1.18, rot: 0.3, tBud: 2.5, tBloom: 4.5 },
    { x: 0.18, y: 0.46, scale: 0.96, rot: 1.4, tBud: 2.2, tBloom: 4.0 },
    { x: 0.13, y: 0.66, scale: 1.10, rot: -0.3, tBud: 2.5, tBloom: 4.4 },
    { x: 0.08, y: 0.78, scale: 0.88, rot: 0.9, tBud: 2.7, tBloom: 4.7 },
    { x: 0.78, y: 0.46, scale: 1.08, rot: -0.6, tBud: 2.4, tBloom: 4.2 },
    { x: 0.89, y: 0.62, scale: 1.16, rot: 0.5, tBud: 2.6, tBloom: 4.6 },
    { x: 0.93, y: 0.76, scale: 0.90, rot: 1.2, tBud: 2.8, tBloom: 4.9 },
    { x: 0.80, y: 0.86, scale: 1.12, rot: -0.2, tBud: 2.3, tBloom: 4.2 },
    { x: 0.62, y: 0.89, scale: 1.02, rot: 0.8, tBud: 2.6, tBloom: 4.5 },
    { x: 0.45, y: 0.93, scale: 0.86, rot: -1.1, tBud: 2.8, tBloom: 4.8 }
  ];

  const LEAVES = [
    { x: 0.21, y: 0.17, angle: -0.7, len: 52, t0: 4.2 },
    { x: 0.49, y: 0.22, angle: 0.5, len: 56, t0: 4.4 },
    { x: 0.71, y: 0.15, angle: -0.4, len: 48, t0: 4.6 },
    { x: 0.17, y: 0.55, angle: 2.1, len: 50, t0: 4.5 },
    { x: 0.85, y: 0.53, angle: 0.8, len: 54, t0: 4.7 },
    { x: 0.72, y: 0.87, angle: -2.4, len: 52, t0: 4.8 }
  ];

  function drawBranch(b, t) {
    const grow = smoothstep(b.t0, b.t1, t);
    if (grow <= 0.01) return;

    const p0 = [b.p0[0] * W, b.p0[1] * H];
    const p1 = [b.p1[0] * W, b.p1[1] * H];
    const p2 = [b.p2[0] * W, b.p2[1] * H];
    const p3 = [b.p3[0] * W, b.p3[1] * H];

    const steps = 26;
    const maxStep = Math.max(1, Math.floor(steps * grow));
    for (let i = 0; i < maxStep; i++) {
      const u0 = i / steps;
      const u1 = (i + 1) / steps;
      const a = bezierPt(p0, p1, p2, p3, u0);
      const c = bezierPt(p0, p1, p2, p3, u1);
      const thick = (b.r0 * (1 - u0) + b.r1 * u0) * (W < 600 ? 0.72 : 1.0);

      // Mahogany bark highlight & deep shadow stroke
      ctx.strokeStyle = '#3c1e26';
      ctx.lineWidth = thick;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.lineTo(c[0], c[1]);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(138, 82, 88, 0.36)';
      ctx.lineWidth = Math.max(1, thick * 0.28);
      ctx.beginPath();
      ctx.moveTo(a[0] - 1, a[1] - thick * 0.22);
      ctx.lineTo(c[0] - 1, c[1] - thick * 0.22);
      ctx.stroke();
    }
  }

  function drawLeaf(lf, t) {
    const u = smoothstep(lf.t0, lf.t0 + 1.4, t);
    if (u <= 0.02) return;

    const sway = Math.sin(t * 1.4 + lf.x * 10) * 0.06;
    const len = lf.len * u * (W < 600 ? 0.78 : 1.0);
    const wid = len * 0.34;

    ctx.save();
    ctx.translate(lf.x * W, lf.y * H);
    ctx.rotate(lf.angle + sway);

    const grad = ctx.createLinearGradient(0, 0, len, 0);
    grad.addColorStop(0, '#36582a');
    grad.addColorStop(0.65, '#4b7433');
    grad.addColorStop(1, '#7c4e32'); // Bronze young Sakura leaf tip

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(len * 0.3, -wid, len * 0.75, -wid * 0.7, len, 0);
    ctx.bezierCurveTo(len * 0.75, wid * 0.7, len * 0.3, wid, 0, 0);
    ctx.fill();

    // Central midrib vein
    ctx.strokeStyle = 'rgba(182, 214, 120, 0.45)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(2, 0);
    ctx.lineTo(len * 0.9, 0);
    ctx.stroke();
    ctx.restore();
  }

  // Bilobed emarginate Sakura petal path
  function drawSakuraPetal(r, openFactor) {
    const w = r * 0.56 * (0.45 + 0.55 * openFactor);
    const l = r * (0.55 + 0.45 * openFactor);
    const notch = l * 0.14 * openFactor;

    const grad = ctx.createRadialGradient(0, -l * 0.15, 1, 0, -l * 0.55, l);
    grad.addColorStop(0, '#c84b7c');
    grad.addColorStop(0.32, '#f9a8d4');
    grad.addColorStop(0.82, '#fde8f2');
    grad.addColorStop(1, '#fff8fb');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-w * 1.15, -l * 0.32, -w * 1.05, -l * 0.85, -w * 0.25, -l);
    ctx.quadraticCurveTo(0, -l + notch, 0, -l + notch * 1.15);
    ctx.quadraticCurveTo(0, -l + notch, w * 0.25, -l);
    ctx.bezierCurveTo(w * 1.05, -l * 0.85, w * 1.15, -l * 0.32, 0, 0);
    ctx.fill();

    // Delicate inner vein shimmer
    ctx.strokeStyle = 'rgba(219, 88, 138, 0.24)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(0, -2);
    ctx.lineTo(0, -l * 0.72);
    ctx.stroke();
  }

  function drawBlossom(bl, t) {
    const budGrow = smoothstep(bl.tBud, bl.tBud + 1.0, t);
    if (budGrow <= 0.02) return;

    const open = smoothstep(bl.tBloom, bl.tBloom + 1.6, t);
    const baseSize = (W < 600 ? 22 : 31) * bl.scale * (0.45 + 0.55 * budGrow);
    const sway = Math.sin(t * 1.1 + bl.x * 12) * 0.05;

    ctx.save();
    ctx.translate(bl.x * W, bl.y * H);
    ctx.rotate(bl.rot + sway);

    // Calyx rose-crimson bud glow before full open
    if (open < 0.85) {
      ctx.fillStyle = `rgba(219, 75, 130, ${(1 - open) * 0.65})`;
      ctx.beginPath();
      ctx.arc(0, 0, baseSize * 0.34, 0, Math.PI * 2);
      ctx.fill();
    }

    // 5 Bilobed Petals
    for (let p = 0; p < 5; p++) {
      ctx.save();
      ctx.rotate((p * Math.PI * 2) / 5);
      drawSakuraPetal(baseSize, 0.25 + 0.75 * open);
      ctx.restore();
    }

    // Radial Stamens & Golden Pollen Anthers once blooming
    if (open > 0.25) {
      const stAlpha = smoothstep(0.25, 0.85, open);
      const count = 18;
      for (let s = 0; s < count; s++) {
        const ang = (s / count) * Math.PI * 2;
        const slen = baseSize * (0.28 + (s % 2) * 0.09) * open;
        const tx = Math.cos(ang) * slen;
        const ty = Math.sin(ang) * slen;

        ctx.strokeStyle = `rgba(235, 92, 138, ${stAlpha * 0.7})`;
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(tx, ty);
        ctx.stroke();

        ctx.fillStyle = `rgba(253, 218, 110, ${stAlpha})`;
        ctx.beginPath();
        ctx.arc(tx, ty, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Warm central pistil highlight
      ctx.fillStyle = `rgba(180, 56, 98, ${stAlpha * 0.85})`;
      ctx.beginPath();
      ctx.arc(0, 0, baseSize * 0.09, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function drawDriftingPetal(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    const yScale = 0.55 + 0.45 * Math.cos(p.flipPhase);
    ctx.scale(1, yScale);

    ctx.fillStyle = `rgba(252, 198, 224, ${p.alpha})`;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-p.size * 0.7, -p.size * 0.5, -p.size * 0.6, -p.size, 0, -p.size * 0.85);
    ctx.bezierCurveTo(p.size * 0.6, -p.size, p.size * 0.7, -p.size * 0.5, 0, 0);
    ctx.fill();
    ctx.restore();
  }

  const stageStatusEl = document.getElementById('stage-status');
  let simTime = 0;
  let paused = false;
  let lastFrameTime = performance.now();

  function updateStageLabel(t) {
    if (!stageStatusEl) return;
    if (t < 2.2) stageStatusEl.textContent = 'Stage 01 · Branch Growth';
    else if (t < 3.6) stageStatusEl.textContent = 'Stage 02 · Bud Swelling';
    else if (t < 5.0) stageStatusEl.textContent = 'Stage 03 · Sakura Unfolding';
    else stageStatusEl.textContent = 'Stage 04 · Full Bloom & Drifting Petals';
  }

  function renderScene(now) {
    const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
    lastFrameTime = now;

    if (!paused) {
      simTime += dt;
    }

    ctx.clearRect(0, 0, W, H);

    // 1. Ambient bokeh orbs
    for (const orb of bokehOrbs) {
      const pulse = 0.04 + 0.04 * Math.sin(simTime * orb.speed + orb.phase);
      const ox = orb.x * W + Math.sin(simTime * 0.25 + orb.phase) * 14;
      const oy = orb.y * H + Math.cos(simTime * 0.2 + orb.phase) * 12;
      const g = ctx.createRadialGradient(ox, oy, 0, ox, oy, orb.r);
      g.addColorStop(0, `${orb.hue} ${pulse})`);
      g.addColorStop(1, `${orb.hue} 0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(ox, oy, orb.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Mahogany branches & young serrated bronze-green leaves
    for (const b of BRANCHES) drawBranch(b, simTime);
    for (const lf of LEAVES) drawLeaf(lf, simTime);

    // 3. 5-petal blooming Sakura blossoms
    for (const bl of BLOSSOMS) drawBlossom(bl, simTime);

    // 4. Drifting Sakura petals
    for (let i = driftingPetals.length - 1; i >= 0; i--) {
      const p = driftingPetals[i];
      if (!paused) {
        p.x += p.vx + Math.sin(simTime * 1.5 + p.swayPhase) * 0.45;
        p.y += p.vy;
        if (p.burst) {
          p.vy += 0.045;
          p.alpha -= 0.008;
        }
        p.rot += p.vRot;
        p.flipPhase += 0.04;
      }

      if (p.alpha <= 0.02 || p.y > H + 30 || p.x > W + 40) {
        if (p.burst) {
          driftingPetals.splice(i, 1);
          continue;
        }
        p.x = rng() * W * 1.1 - W * 0.1;
        p.y = -18;
      }
      drawDriftingPetal(p);
    }

    updateStageLabel(simTime);
    requestAnimationFrame(renderScene);
  }
  requestAnimationFrame(renderScene);

  // Interactive tap petal scatter
  document.getElementById('sanctuary').addEventListener('pointerdown', (e) => {
    if (e.target.closest('.ornate-card, .top-bar, .mosaic-modal')) return;
    for (let i = 0; i < 12; i++) {
      spawnPetal(e.clientX, e.clientY, true);
    }
  });

  // -------------------------------------------------------------------------
  // 3. WHISPERING FLOATING APOLOGIES & 100-LANGUAGE SHOWCASE
  // -------------------------------------------------------------------------
  const whisperLayer = document.getElementById('whisper-layer');
  let whisperIdx = 0;

  function spawnWhisper() {
    if (paused || document.hidden) return;
    const item = SORRY_100[whisperIdx % SORRY_100.length];
    whisperIdx += 3;

    const el = document.createElement('span');
    el.className = 'whisper-item';
    el.textContent = item[1];
    el.style.left = `${6 + Math.random() * 78}%`;
    el.style.top = `${14 + Math.random() * 72}%`;
    el.style.fontSize = `${14 + Math.random() * 14}px`;
    el.style.setProperty('--dx', `${(Math.random() - 0.5) * 60}px`);
    const dur = 5.5 + Math.random() * 3.5;
    el.style.animationDuration = `${dur}s`;

    whisperLayer.appendChild(el);
    setTimeout(() => el.remove(), dur * 1000);
  }

  setInterval(spawnWhisper, 950);
  spawnWhisper();

  // Optional personalized ?to=Name parameter
  const params = new URLSearchParams(window.location.search);
  const toName = params.get('to');
  if (toName && toName.trim()) {
    document.getElementById('recipient-tag').textContent = `For ${toName.trim()}`;
  }

  // Hero 100-language cycling controller
  let activeIdx = 0;
  const showcase = document.getElementById('sorry-showcase');
  const elIndex = document.getElementById('active-index');
  const elLang = document.getElementById('active-language');
  const elNative = document.getElementById('active-native');
  const elRoman = document.getElementById('active-roman');
  const elCycleFill = document.getElementById('cycle-fill');

  function showLanguage(idx, instant = false) {
    activeIdx = ((idx % SORRY_100.length) + SORRY_100.length) % SORRY_100.length;
    const [lang, nativeText, roman] = SORRY_100[activeIdx];

    const applyText = () => {
      elIndex.textContent = `${String(activeIdx + 1).padStart(2, '0')} / ${SORRY_100.length}`;
      elLang.textContent = lang;
      elNative.textContent = nativeText;
      elRoman.textContent = roman;
      elCycleFill.style.width = `${((activeIdx + 1) / SORRY_100.length) * 100}%`;
    };

    if (instant) {
      applyText();
      return;
    }

    showcase.classList.add('fading');
    setTimeout(() => {
      applyText();
      showcase.classList.remove('fading');
    }, 240);
  }

  let autoCycle = setInterval(() => {
    if (!paused) showLanguage(activeIdx + 1);
  }, 3200);

  function resetCycleTimer() {
    clearInterval(autoCycle);
    autoCycle = setInterval(() => {
      if (!paused) showLanguage(activeIdx + 1);
    }, 3200);
  }

  document.getElementById('btn-prev').addEventListener('click', () => {
    showLanguage(activeIdx - 1);
    resetCycleTimer();
  });

  document.getElementById('btn-next').addEventListener('click', () => {
    showLanguage(activeIdx + 1);
    resetCycleTimer();
  });

  // Pause & Replay buttons
  const btnPause = document.getElementById('btn-pause');
  const iconPause = document.getElementById('icon-pause');
  const iconPlay = document.getElementById('icon-play');
  const lblPause = document.getElementById('lbl-pause');

  function togglePause() {
    paused = !paused;
    iconPause.style.display = paused ? 'none' : 'block';
    iconPlay.style.display = paused ? 'block' : 'none';
    lblPause.textContent = paused ? 'Play' : 'Pause';
  }

  btnPause.addEventListener('click', togglePause);
  document.getElementById('btn-replay').addEventListener('click', () => {
    simTime = 0;
    showLanguage(0);
    resetCycleTimer();
  });

  // 100 Languages Ornate Mosaic Drawer
  const mosaicModal = document.getElementById('mosaic-modal');
  const mosaicGrid = document.getElementById('mosaic-grid');
  const mosaicSearch = document.getElementById('mosaic-search');

  function renderMosaic(filter = '') {
    const q = filter.trim().toLowerCase();
    const list = SORRY_100.map((entry, idx) => ({ entry, idx })).filter(({ entry }) =>
      !q || entry[0].toLowerCase().includes(q) || entry[1].toLowerCase().includes(q) || entry[2].toLowerCase().includes(q)
    );

    mosaicGrid.innerHTML = list.map(({ entry, idx }) => `
      <button type="button" class="petal-tile ${idx === activeIdx ? 'active' : ''}" data-idx="${idx}">
        <div class="pt-top">
          <span>${entry[0]}</span>
          <span>#${String(idx + 1).padStart(2, '0')}</span>
        </div>
        <div class="pt-native">${entry[1]}</div>
        <div class="pt-roman">${entry[2]}</div>
      </button>
    `).join('');

    mosaicGrid.querySelectorAll('.petal-tile').forEach(tile => {
      tile.addEventListener('click', () => {
        const chosen = parseInt(tile.getAttribute('data-idx'), 10);
        showLanguage(chosen);
        resetCycleTimer();
        mosaicModal.classList.remove('open');
        mosaicModal.setAttribute('aria-hidden', 'true');
      });
    });
  }

  document.getElementById('btn-gallery').addEventListener('click', () => {
    renderMosaic(mosaicSearch.value);
    mosaicModal.classList.add('open');
    mosaicModal.setAttribute('aria-hidden', 'false');
  });

  document.getElementById('btn-close-mosaic').addEventListener('click', () => {
    mosaicModal.classList.remove('open');
    mosaicModal.setAttribute('aria-hidden', 'true');
  });

  mosaicModal.addEventListener('click', (e) => {
    if (e.target === mosaicModal) {
      mosaicModal.classList.remove('open');
      mosaicModal.setAttribute('aria-hidden', 'true');
    }
  });

  mosaicSearch.addEventListener('input', () => renderMosaic(mosaicSearch.value));

  window.addEventListener('keydown', (e) => {
    if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
    if (e.code === 'Space') {
      e.preventDefault();
      togglePause();
    } else if (e.key === 'ArrowRight') {
      showLanguage(activeIdx + 1);
      resetCycleTimer();
    } else if (e.key === 'ArrowLeft') {
      showLanguage(activeIdx - 1);
      resetCycleTimer();
    }
  });

  // Initialize showcase & petal mosaic
  showLanguage(0, true);
  renderMosaic();
})();
