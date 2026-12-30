// Vocal Coach — app.js
const sections = document.querySelectorAll('.section');
const navBtns = document.querySelectorAll('nav button');

navBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.section;
    sections.forEach(s => s.classList.remove('active'));
    document.getElementById(target).classList.add('active');
    navBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});
document.querySelector('[data-section="home"]').classList.add('active');

// ---------- Lessons data ----------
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

// Render lessons
const lessonList = document.getElementById('lessonList');
lessons.forEach(l => {
  const card = document.createElement('div');
  card.className = 'lesson-card';
  card.innerHTML = `
    <h3>${l.title} <span style="color:var(--muted);font-weight:normal;font-size:0.85rem;">(${l.level})</span></h3>
    <p>${l.desc}</p>
    <div class="anim-box"><div class="breath" style="display:${l.anim==='breath'?'block':'none'}"></div><span style="color:var(--muted)">${l.anim === 'breath' ? '' : 'Visual guide: practice slowly and observe your body'}</span></div>
    <p class="expert">${l.tip}</p>
    <button onclick="document.querySelector('[data-section=practice]').click()">Practice this</button>
  `;
  lessonList.appendChild(card);
});

// Render tips
const tipsList = document.getElementById('tipsList');
tips.forEach(t => {
  const card = document.createElement('div');
  card.className = 'tip-card';
  card.innerHTML = `<strong>${t.source}</strong><p>${t.text}</p>`;
  tipsList.appendChild(card);
});

// Progress (simple localStorage)
function loadProgress() {
  const p = JSON.parse(localStorage.getItem('vocalProgress') || '{}');
  document.querySelectorAll('.progress').forEach(el => {
    const level = el.dataset.progress;
    const pct = p[level] || 0;
    el.style.setProperty('--p', pct + '%');
  });
}
loadProgress();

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
    mouth.className = 'mouth ' + v;
    const info = vowelData[v];
    document.getElementById('vowelInfo').innerHTML = `<h3>${info.name}</h3><p>${info.desc}</p><p class="expert">${info.tip}</p>`;
  });
});

// ---------- Pitch detection ----------
let audioCtx, analyser, source, rafId, isListening = false;
const canvas = document.getElementById('pitchCanvas');
const ctx = canvas.getContext('2d');
const history = [];
const HISTORY_LEN = 120;

function detectPitch(buf, sampleRate) {
  const n = buf.length;
  let rms = 0;
  for (let i = 0; i < n; i++) rms += buf[i] * buf[i];
  rms = Math.sqrt(rms / n);
  if (rms < 0.012) return null;

  const minLag = Math.floor(sampleRate / 1000);
  const maxLag = Math.floor(sampleRate / 70);
  let bestLag = -1, best = 0;
  for (let lag = minLag; lag <= maxLag; lag++) {
    let sum = 0;
    for (let i = 0; i < n - lag; i++) sum += buf[i] * buf[i + lag];
    if (sum > best) { best = sum; bestLag = lag; }
  }
  if (bestLag <= 0) return null;

  // simple parabolic
  const a = bestLag > minLag ? (() => { let s=0; for(let i=0;i<n-bestLag+1;i++) s += buf[i]*buf[i+bestLag-1]; return s; })() : best;
  const c = bestLag < maxLag ? (() => { let s=0; for(let i=0;i<n-bestLag-1;i++) s += buf[i]*buf[i+bestLag+1]; return s; })() : best;
  const shift = (a - c) / (2 * (a - 2 * best + c)) || 0;
  return sampleRate / (bestLag + shift);
}

function freqToNote(freq) {
  const notes = ['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
  const midi = Math.round(12 * Math.log2(freq / 440) + 69);
  const name = notes[midi % 12] + Math.floor(midi / 12 - 1);
  const ref = 440 * Math.pow(2, (midi - 69) / 12);
  const cents = Math.round(1200 * Math.log2(freq / ref));
  return { name, cents, midi };
}

async function startMic() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false }
    });
    audioCtx = new AudioContext();
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 2048;
    source = audioCtx.createMediaStreamSource(stream);
    source.connect(analyser);
    isListening = true;
    document.getElementById('micBtn').textContent = 'Stop Microphone';
    document.getElementById('micBtn').classList.add('recording');
    loop();
  } catch (e) {
    alert('Microphone access denied or unavailable. Please allow mic permission and try again.');
  }
}

function stopMic() {
  if (source) source.disconnect();
  if (audioCtx) audioCtx.close();
  cancelAnimationFrame(rafId);
  isListening = false;
  document.getElementById('micBtn').textContent = 'Start Microphone';
  document.getElementById('micBtn').classList.remove('recording');
}

document.getElementById('micBtn').addEventListener('click', () => {
  if (isListening) stopMic(); else startMic();
});

const buf = new Float32Array(2048);
function loop() {
  if (!isListening) return;
  analyser.getFloatTimeDomainData(buf);
  const freq = detectPitch(buf, audioCtx.sampleRate);
  const target = parseFloat(document.getElementById('targetNote').value);

  if (freq && freq > 60 && freq < 1200) {
    const { name, cents } = freqToNote(freq);
    document.getElementById('noteName').textContent = name;
    const centsEl = document.getElementById('cents');
    centsEl.textContent = (cents >= 0 ? '+' : '') + cents + '¢';
    centsEl.className = Math.abs(cents) < 15 ? 'good' : Math.abs(cents) < 35 ? 'warn' : 'bad';
    document.getElementById('freq').textContent = freq.toFixed(1) + ' Hz';

    const targetCents = Math.round(1200 * Math.log2(freq / target));
    const score = Math.max(0, 100 - Math.abs(targetCents) * 1.5);
    document.getElementById('score').textContent = 'Accuracy: ' + Math.round(score) + '%';

    history.push(freq);
    if (history.length > HISTORY_LEN) history.shift();
  } else {
    document.getElementById('noteName').textContent = '—';
    document.getElementById('cents').textContent = '—';
    document.getElementById('cents').className = '';
    document.getElementById('freq').textContent = '— Hz';
  }

  drawCanvas(target);
  rafId = requestAnimationFrame(loop);
}

function drawCanvas(target) {
  const w = canvas.width, h = canvas.height;
  ctx.fillStyle = '#0a0c10';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#2a3140';
  ctx.beginPath();
  ctx.moveTo(0, h/2);
  ctx.lineTo(w, h/2);
  ctx.stroke();

  if (history.length < 2) return;
  ctx.beginPath();
  ctx.strokeStyle = '#3d9a8b';
  ctx.lineWidth = 2;
  for (let i = 0; i < history.length; i++) {
    const x = (i / (HISTORY_LEN - 1)) * w;
    const norm = Math.log2(history[i] / target);
    const y = h/2 - norm * 80;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
}

// Simple progress bump when practicing
document.getElementById('micBtn').addEventListener('click', () => {
  if (isListening) {
    const p = JSON.parse(localStorage.getItem('vocalProgress') || '{}');
    ['beginner','intermediate','advanced','expert'].forEach(l => {
      p[l] = Math.min(100, (p[l] || 0) + 2);
    });
    localStorage.setItem('vocalProgress', JSON.stringify(p));
    loadProgress();
  }
});

console.log('Vocal Coach ready. Allow microphone to begin pitch analysis.');