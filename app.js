// Vocal Coach — app.js (production audit pass)
// Version: 20261230-080307_v001
// Key fixes: media stream cleanup, single click handler, localStorage safety,
// AudioContext resume, canvas HiDPI, bounded pitch work, null guards.

const sections = document.querySelectorAll('.section');
const navBtns = document.querySelectorAll('nav button');

function showSection(id) {
  // Guard: only activate known sections
  const target = document.getElementById(id);
  if (!target) return;
  sections.forEach(s => s.classList.remove('active'));
  target.classList.add('active');
  navBtns.forEach(b => b.classList.toggle('active', b.dataset.section === id));
}

navBtns.forEach(btn => {
  btn.addEventListener('click', () => showSection(btn.dataset.section));
});
// Safe initial section
if (document.getElementById('home')) showSection('home');

// ---------- Lessons data (static — safe for innerHTML) ----------
const lessons = [
  {
    level: 'beginner',
    title: 'Posture & Alignment',
    desc: 'Stand tall: heels, hips, shoulder blades and head in a line. Soft knees, long neck, relaxed shoulders. Good posture frees the breath and resonance.',
    anim: 'posture',
    tip: 'Imagine a string lifting the crown of your head. Keep the chin level — never lift it for high notes.'
  },
  {
    level: 'beginner',
    title: 'Diaphragmatic Breath',
    desc: 'Breathe low. Feel the lower ribs and belly expand on the inhale. On the exhale, keep the ribs gently open and release air steadily.',
    anim: 'breath',
    tip: 'Practice a quiet “sss” for 10–15 seconds. Steady stream = good support.'
  },
  {
    level: 'beginner',
    title: 'Pitch Matching',
    desc: 'Play a note, imagine it, then sing it. Hold until it locks. Use the live pitch display to see cents deviation.',
    anim: 'pitch',
    tip: 'Start on comfortable mid-range notes. Green (±15 cents) is the target.'
  },
  {
    level: 'beginner',
    title: 'SOVT Warm-ups',
    desc: 'Lip trills, humming, and straw phonation reduce tension and connect registers gently.',
    anim: 'trill',
    tip: 'Lip trills are used by nearly every professional singer for warm-up and recovery.'
  },
  {
    level: 'intermediate',
    title: 'Vowel Shaping',
    desc: 'The vowel is the tone. Keep the jaw free, tongue tip behind lower teeth for “ah”. Modify slightly higher: ee → ih, ah → uh.',
    anim: 'vowel',
    tip: 'Whitney Houston kept a consistent open vocal tract. Open vowels more as pitch rises so the note stays free.'
  },
  {
    level: 'intermediate',
    title: 'Resonance & Placement',
    desc: 'Feel vibration in the mask (cheeks, nose bridge) for brightness without nasality. Hum into “ng” then open to vowel.',
    anim: 'resonance',
    tip: 'Forward placement projects better and reduces throat tension.'
  },
  {
    level: 'intermediate',
    title: 'Registers & Passaggio',
    desc: 'Slide smoothly through the break with sirens on “oo” or “ng”. Mixed voice blends chest power with head lightness.',
    anim: 'siren',
    tip: 'Never force the chest voice higher. Let the mix take over.'
  },
  {
    level: 'advanced',
    title: 'Belting & Power',
    desc: 'Belting is a bright, speech-like mix with strong support. Keep the larynx relatively stable and vowels open.',
    anim: 'belt',
    tip: 'Whitney often used a slightly darker, more open vowel even on powerful notes — not always ultra-bright.'
  },
  {
    level: 'advanced',
    title: 'Vibrato Control',
    desc: 'Natural vibrato is a healthy oscillation (5–7 Hz). Practice straight tone then release into vibrato.',
    anim: 'vibrato',
    tip: 'Forced vibrato sounds artificial. Let it emerge from supported, free tone.'
  },
  {
    level: 'advanced',
    title: 'Diction & Consonants',
    desc: 'Clear consonants without tension. Emphasize important words. Minimize extra “h” sounds on vowels.',
    anim: 'diction',
    tip: 'Expert singers spend most of the breath on pure vowels and keep consonants crisp but short.'
  },
  {
    level: 'expert',
    title: 'Runs & Melismas',
    desc: 'Practice slow, then speed up. Use a light “ha” or “ya” onset. Keep the jaw free.',
    anim: 'runs',
    tip: 'Freddie Mercury and Whitney Houston used precise, supported runs rather than random sliding.'
  },
  {
    level: 'expert',
    title: 'Emotional Phrasing',
    desc: 'Use dynamics, slight vowel color changes, and breath placement to convey meaning. Hold back air on peaks instead of pushing.',
    anim: 'emotion',
    tip: 'Great performances (Adele, Sam Cooke, Freddie) come from deliberate choices in support, color, and diction.'
  }
];

const tips = [
  { source: 'Whitney Houston analyses', text: 'Keep the vocal tract consistent and open. Modify closed vowels toward more open ones on high notes so the larynx stays free and the tone remains full.' },
  { source: 'Whitney Houston analyses', text: 'Emphasize consonants for clarity and rhythmic drive, but never at the expense of an open throat on the vowel.' },
  { source: 'Freddie Mercury / Queen', text: 'Power comes from efficient breath support and focused resonance, not throat tension. High notes stay free when the jaw and tongue stay relaxed.' },
  { source: 'Contemporary coaches', text: 'SOVT exercises (lip trills, straw, humming) are the safest and most effective warm-up and cool-down used by professional singers.' },
  { source: 'Classical & pop coaches', text: 'Pitch accuracy improves fastest when you train the ear and the voice together: imagine the note, sing it, then check with a tuner.' },
  { source: 'Expert diction', text: 'Spend the majority of each note on the pure vowel. Short, precise consonants keep lyrics clear without interrupting tone.' },
  { source: 'Register blending', text: 'Smooth passaggio work with sirens and gentle slides prevents cracks and builds a connected voice from low to high.' },
  { source: 'Vibrato', text: 'Healthy vibrato is a byproduct of free, supported tone. Practice holding straight tone, then allow the natural oscillation to appear.' }
];

// Render lessons (static data — innerHTML is acceptable here)
const lessonList = document.getElementById('lessonList');
if (lessonList) {
  lessons.forEach(l => {
    const card = document.createElement('div');
    card.className = 'lesson-card';
    card.innerHTML = `
      <h3>${l.title} <span style="color:var(--muted);font-weight:normal;font-size:0.85rem;">(${l.level})</span></h3>
      <p>${l.desc}</p>
      <div class="anim-box"><div class="breath" style="display:${l.anim==='breath'?'block':'none'}"></div><span style="color:var(--muted)">${l.anim === 'breath' ? '' : 'Visual guide: practice slowly and observe your body'}</span></div>
      <p class="expert">${l.tip}</p>
      <button type="button" data-goto="practice">Practice this</button>
    `;
    lessonList.appendChild(card);
  });
  // Delegate instead of inline onclick (cleaner + safer)
  lessonList.addEventListener('click', e => {
    if (e.target.matches('[data-goto="practice"]')) showSection('practice');
  });
}

// Render tips
const tipsList = document.getElementById('tipsList');
if (tipsList) {
  tips.forEach(t => {
    const card = document.createElement('div');
    card.className = 'tip-card';
    card.innerHTML = `<strong>${t.source}</strong><p>${t.text}</p>`;
    tipsList.appendChild(card);
  });
}

// ---------- Progress (fail-closed localStorage) ----------
function loadProgress() {
  let p = {};
  try {
    const raw = localStorage.getItem('vocalProgress');
    if (raw) p = JSON.parse(raw);
    if (typeof p !== 'object' || p === null) p = {};
  } catch (err) {
    // Corrupted storage — ignore and start fresh
    console.warn('Progress load failed, resetting:', err.message);
    p = {};
  }
  document.querySelectorAll('.progress').forEach(el => {
    const level = el.dataset.progress;
    const pct = Math.min(100, Math.max(0, Number(p[level]) || 0));
    el.style.setProperty('--p', pct + '%');
  });
}
loadProgress();

function bumpProgress(amount = 1) {
  let p = {};
  try {
    const raw = localStorage.getItem('vocalProgress');
    if (raw) p = JSON.parse(raw) || {};
  } catch { p = {}; }
  ['beginner', 'intermediate', 'advanced', 'expert'].forEach(l => {
    p[l] = Math.min(100, (Number(p[l]) || 0) + amount);
  });
  try {
    localStorage.setItem('vocalProgress', JSON.stringify(p));
  } catch (err) {
    console.warn('Progress save failed:', err.message);
  }
  loadProgress();
}

// ---------- Pronunciation ----------
const vowelData = {
  ah: { name: 'AH', desc: 'Jaw dropped ~2 finger widths. Tongue relaxed and low. Bright, open sound.', tip: 'Expert tip (Whitney Houston style): Keep the vocal tract consistent. Open vowels more as pitch rises so the note stays free.' },
  ee: { name: 'EE', desc: 'Lips slightly spread, tongue high and forward. Bright, focused.', tip: 'On higher notes, allow “ee” to relax slightly toward “ih” so it doesn’t tighten.' },
  oh: { name: 'OH', desc: 'Lips rounded, jaw moderately open. Warm, round tone.', tip: 'Maintain the rounded shape without pushing the lips forward excessively.' },
  oo: { name: 'OO', desc: 'Lips more tightly rounded (pucker). Darker, more covered.', tip: 'Useful for accessing head voice and smoothing the passaggio.' },
  eh: { name: 'EH', desc: 'Jaw mid-open, tongue mid-high. Neutral, speech-like.', tip: 'Good bridging vowel between open and closed shapes.' }
};

document.querySelectorAll('.vowel-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.vowel-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const v = btn.dataset.vowel;
    const mouth = document.getElementById('mouth');
    const infoEl = document.getElementById('vowelInfo');
    if (mouth) mouth.className = 'mouth ' + v;
    const info = vowelData[v];
    if (info && infoEl) {
      infoEl.innerHTML = `<h3>${info.name}</h3><p>${info.desc}</p><p class="expert">${info.tip}</p>`;
    }
  });
});

// ---------- Pitch detection ----------
let audioCtx = null;
let analyser = null;
let source = null;
let mediaStream = null;          // FIX: retain stream so we can stop tracks
let rafId = 0;
let isListening = false;
const canvas = document.getElementById('pitchCanvas');
const ctx2d = canvas ? canvas.getContext('2d') : null;
const history = [];
const HISTORY_LEN = 100;         // slightly shorter for smoother draw

// HiDPI canvas sizing (avoids blur on Retina / high-DPI)
function resizeCanvas() {
  if (!canvas || !ctx2d) return;
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = Math.round(rect.width * dpr);
  canvas.height = Math.round(rect.height * dpr);
  ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
}
if (canvas) {
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
}

// Autocorrelation pitch detector with early RMS gate and limited lag range.
// O(n * lagRange) is acceptable for 2048 samples at ~30-60 fps on modern devices;
// lag range is capped to human vocal fundamentals.
function detectPitch(buf, sampleRate) {
  const n = buf.length;
  if (n < 64) return null;

  // RMS gate — silence / noise floor
  let sumSq = 0;
  for (let i = 0; i < n; i++) sumSq += buf[i] * buf[i];
  const rms = Math.sqrt(sumSq / n);
  if (rms < 0.012) return null;

  // Vocal range: ~70 Hz – 1000 Hz
  const minLag = Math.max(1, Math.floor(sampleRate / 1000));
  const maxLag = Math.min(Math.floor(sampleRate / 70), n - 2);
  if (maxLag <= minLag) return null;

  let bestLag = -1;
  let best = -Infinity;
  for (let lag = minLag; lag <= maxLag; lag++) {
    let sum = 0;
    const limit = n - lag;
    for (let i = 0; i < limit; i++) sum += buf[i] * buf[i + lag];
    if (sum > best) {
      best = sum;
      bestLag = lag;
    }
  }
  if (bestLag <= 0 || best <= 0) return null;

  // Parabolic interpolation (neighbor autocorr computed only once)
  let a = best, c = best;
  if (bestLag > minLag) {
    a = 0;
    const lim = n - (bestLag - 1);
    for (let i = 0; i < lim; i++) a += buf[i] * buf[i + bestLag - 1];
  }
  if (bestLag < maxLag) {
    c = 0;
    const lim = n - (bestLag + 1);
    for (let i = 0; i < lim; i++) c += buf[i] * buf[i + bestLag + 1];
  }
  const denom = a - 2 * best + c;
  const shift = denom !== 0 ? (a - c) / (2 * denom) : 0;
  const period = bestLag + Math.max(-1, Math.min(1, shift));
  return sampleRate / period;
}

function freqToNote(freq) {
  if (!freq || freq <= 0) return null;
  const notes = ['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
  const midi = Math.round(12 * Math.log2(freq / 440) + 69);
  if (midi < 0 || midi > 127) return null;
  const name = notes[midi % 12] + Math.floor(midi / 12 - 1);
  const ref = 440 * Math.pow(2, (midi - 69) / 12);
  const cents = Math.round(1200 * Math.log2(freq / ref));
  return { name, cents, midi };
}

async function startMic() {
  if (isListening) return;
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: false,
        noiseSuppression: false,
        autoGainControl: false,
        channelCount: 1
      }
    });
    mediaStream = stream;                         // retain for cleanup

    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    // FIX: Safari/iOS often starts suspended — must resume after user gesture
    if (audioCtx.state === 'suspended') await audioCtx.resume();

    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 2048;
    analyser.smoothingTimeConstant = 0;           // raw for pitch accuracy

    source = audioCtx.createMediaStreamSource(stream);
    source.connect(analyser);

    isListening = true;
    const btn = document.getElementById('micBtn');
    if (btn) {
      btn.textContent = 'Stop Microphone';
      btn.classList.add('recording');
    }
    loop();
  } catch (e) {
    console.error('Mic start failed:', e);
    alert('Microphone access denied or unavailable. Please allow microphone permission and try again.');
    cleanupAudio();
  }
}

function cleanupAudio() {
  // FIX: critical — stop media tracks or the mic stays open
  if (mediaStream) {
    mediaStream.getTracks().forEach(t => {
      try { t.stop(); } catch {}
    });
    mediaStream = null;
  }
  if (source) {
    try { source.disconnect(); } catch {}
    source = null;
  }
  if (audioCtx) {
    try { audioCtx.close(); } catch {}
    audioCtx = null;
  }
  analyser = null;
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = 0;
  }
  isListening = false;
  const btn = document.getElementById('micBtn');
  if (btn) {
    btn.textContent = 'Start Microphone';
    btn.classList.remove('recording');
  }
}

function stopMic() {
  cleanupAudio();
}

// Single click handler (removes the previous double-listener race)
const micBtn = document.getElementById('micBtn');
if (micBtn) {
  micBtn.addEventListener('click', () => {
    if (isListening) {
      stopMic();
    } else {
      startMic();
      // Light progress signal on successful start attempt
      bumpProgress(1);
    }
  });
}

const buf = new Float32Array(2048);
function loop() {
  if (!isListening || !analyser || !audioCtx || audioCtx.state === 'closed') return;

  analyser.getFloatTimeDomainData(buf);
  const sampleRate = audioCtx.sampleRate || 48000;
  const freq = detectPitch(buf, sampleRate);

  const targetEl = document.getElementById('targetNote');
  const target = targetEl ? parseFloat(targetEl.value) : 440;
  const safeTarget = Number.isFinite(target) && target > 0 ? target : 440;

  const noteEl = document.getElementById('noteName');
  const centsEl = document.getElementById('cents');
  const freqEl = document.getElementById('freq');
  const scoreEl = document.getElementById('score');

  if (freq && freq > 60 && freq < 1200) {
    const note = freqToNote(freq);
    if (note && noteEl) noteEl.textContent = note.name;
    if (centsEl) {
      centsEl.textContent = (note.cents >= 0 ? '+' : '') + note.cents + '¢';
      centsEl.className = Math.abs(note.cents) < 15 ? 'good' : Math.abs(note.cents) < 35 ? 'warn' : 'bad';
    }
    if (freqEl) freqEl.textContent = freq.toFixed(1) + ' Hz';

    const targetCents = Math.round(1200 * Math.log2(freq / safeTarget));
    const score = Math.max(0, Math.min(100, 100 - Math.abs(targetCents) * 1.2));
    if (scoreEl) scoreEl.textContent = 'Accuracy: ' + Math.round(score) + '%';

    history.push(freq);
    if (history.length > HISTORY_LEN) history.shift();
  } else {
    if (noteEl) noteEl.textContent = '—';
    if (centsEl) { centsEl.textContent = '—'; centsEl.className = ''; }
    if (freqEl) freqEl.textContent = '— Hz';
    if (scoreEl) scoreEl.textContent = 'Accuracy: —';
  }

  drawCanvas(safeTarget);
  rafId = requestAnimationFrame(loop);
}

function drawCanvas(target) {
  if (!ctx2d || !canvas) return;
  const w = canvas.width / (window.devicePixelRatio || 1);
  const h = canvas.height / (window.devicePixelRatio || 1);

  ctx2d.fillStyle = '#0a0c10';
  ctx2d.fillRect(0, 0, w, h);
  ctx2d.strokeStyle = '#2a3140';
  ctx2d.lineWidth = 1;
  ctx2d.beginPath();
  ctx2d.moveTo(0, h / 2);
  ctx2d.lineTo(w, h / 2);
  ctx2d.stroke();

  if (history.length < 2) return;
  ctx2d.beginPath();
  ctx2d.strokeStyle = '#3d9a8b';
  ctx2d.lineWidth = 2;
  for (let i = 0; i < history.length; i++) {
    const x = (i / (HISTORY_LEN - 1)) * w;
    // Guard log2
    const ratio = history[i] / target;
    const norm = ratio > 0 ? Math.log2(ratio) : 0;
    const y = h / 2 - norm * 60;
    if (i === 0) ctx2d.moveTo(x, y);
    else ctx2d.lineTo(x, y);
  }
  ctx2d.stroke();
}

// Cleanup on page hide / unload (prevents lingering mic indicator)
window.addEventListener('pagehide', cleanupAudio);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') cleanupAudio();
});

console.log('Vocal Coach ready (production audit pass).');