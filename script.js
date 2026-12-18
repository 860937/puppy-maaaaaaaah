/* ==========================================================================
   PAPIMA ("PUPPY MA") — BIRTHDAY EXPERIENCE CONFIGURATION & ENGINE
   Edit ONLY the CONFIG object below to personalize names, dates, photos,
   messages, password, music, and preview mode.
   ========================================================================== */

const CONFIG = {
  // Person & sender details
  name: 'Papima',
  nickname: 'Puppy Ma',
  senderName: '[My Name]', // <-- Change this to your name!
  age: 18, // <-- Change to her milestone age

  // Birthday Date Logic (YYYY-MM-DD)
  birthdayDate: '2026-12-14',

  // Preview Mode:
  // "auto"     -> Detects today's local date automatically
  // "before"   -> Forces locked countdown mode
  // "birthday" -> Forces Dec 14 celebration mode
  // "belated"  -> Forces belated birthday mode
  previewMode: 'auto',

  // Set to false before sending the final link if you want to hide the
  // top-right Preview switcher bar from her view.
  showPreviewBar: true,

  // Entrance Gate / Login settings
  username: 'puppy maah', // Case-insensitive
  password: '14.12.2008',
  passwordHint: 'Username: puppy maah • Password: her birthday (DD.MM.YYYY)',
  gateMode: 'password', // "password" (Login) | "both" | "slider"

  // Background Music (place an MP3/WAV in /assets and update the path)
  musicFile: 'assets/birthday-melody.wav',

  // Mini-game target score
  gameTargetScore: 15,

  // Custom Messages
  messages: {
    birthdayGreeting: 'Happy Birthday Papima 🎂',
    belatedGreeting: 'Happy Belated Birthday Papima 💜',
    belatedApology: "Sorry I'm a little late, but my love for you is always on time",
    cakeWish: '✨ Your wish has been sent to the lavender stars, Puppy Ma! May every dream bloom true.',
    closingMessage:
      'Thank you for filling my life with warmth, laughter, and endless light. May this year bring you everything your gentle heart deserves.',
    gameWinMessage:
      '🌸 You caught every bloom! Secret Note: No matter how many seasons pass, Papima, you will always be my favorite person in every universe. 💜',
    letter: `# Happy Birthday, Puppy Maah! ❤️✨

Dear Puppy Maah,

First of all, **Happiest Birthday to you!** ❤️

Sometimes, life brings someone into our world unexpectedly, and we never imagine how important they will become to us. That's exactly what happened with you.

We became close in just a few days. It's crazy how someone can enter our life so suddenly and slowly become such a special part of it. I never expected that our little conversations, silly moments, random talks, and laughs would mean this much to me.

But today, I can honestly say that you're not just a friend to me. You're someone I genuinely care about, someone whose happiness matters to me, and someone I never want to lose.

**You became my favourite notification, my happiest conversation, and one of the most beautiful parts of my life.** 🥹❤️

I don't know what the future holds, and I don't know where life will take us, but I hope we always stay this close. I hope we never run out of things to talk about, never stop annoying each other, and never lose this beautiful bond we've created.

On your special day, I wish you endless happiness, beautiful memories, success, good health, and everything your heart secretly wishes for.

And please, never forget how special you are. You deserve all the love and happiness in this world.

Thank you for coming into my life and making these little days so memorable.

**Once a stranger, now someone I can't imagine my days without.**

Happy Birthday once again, my Puppy Maah! ❤️🧸

With lots of love,
**Someone who is really lucky to have you.** ✨`
  },

  // Photo Gallery (replace /assets/memory-*.svg with your real photos!)
  photos: [
    {
      src: 'assets/memory-1.svg',
      alt: 'Twilight lavender garden memory with Papima',
      caption: 'Twilight laughs under purple skies 💜'
    },
    {
      src: 'assets/memory-2.svg',
      alt: 'Cherry blossom afternoon walk memory',
      caption: 'Blossom walks & endless inside jokes 🌸'
    },
    {
      src: 'assets/memory-3.svg',
      alt: 'Warm late night coffee and conversations memory',
      caption: 'Midnight talks that lasted till sunrise ☕'
    },
    {
      src: 'assets/memory-4.svg',
      alt: 'Violet rose bouquet celebration memory',
      caption: 'Every flower reminds me of your grace 🌹'
    },
    {
      src: 'assets/memory-5.svg',
      alt: 'Stargazing adventure under the night sky',
      caption: 'Counting constellations & big dreams ✨'
    },
    {
      src: 'assets/memory-6.svg',
      alt: 'Royal crown birthday celebration for Puppy Ma',
      caption: 'Always the queen of good vibes, Puppy Ma 👑'
    }
  ],

  // "Reasons I Love You" Flip Cards
  reasons: [
    { icon: '#flower-lavender', text: 'Your laugh instantly turns any stressful day into pure sunshine.' },
    { icon: '#flower-lily', text: 'You listen with your whole heart and never make anyone feel alone.' },
    { icon: '#flower-rose', text: 'Your loyalty and warmth make you the rarest kind of best friend.' },
    { icon: '#flower-blossom', text: 'You remember the tiny details that nobody else notices.' },
    { icon: '#flower-lavender', text: 'Being around you feels safe, effortless, and wonderfully chaotic.' },
    { icon: '#flower-lily', text: 'Your strength and grace inspire me more than words can say.' },
    { icon: '#flower-rose', text: 'Even silence with you feels comfortable and full of understanding.' },
    { icon: '#flower-blossom', text: 'Because you are simply Puppy Ma—irreplaceable in every way.' }
  ],

  // Vertical Memory Timeline
  timelineItems: [
    {
      date: 'Chapter 01',
      title: 'The Day Our Worlds Collided',
      description: 'Little did I know that a simple hello would turn into my favorite lifelong friendship.'
    },
    {
      date: 'Chapter 02',
      title: 'The First Uncontrollable Laughing Fit',
      description: 'Laughing over absolutely nothing until our cheeks hurt—and realizing we share one braincell.'
    },
    {
      date: 'Chapter 03',
      title: 'Through Every Storm & Quiet Night',
      description: 'When things got tough, you stood right beside me with patience, care, and unwavering warmth.'
    },
    {
      date: 'Chapter 04',
      title: 'A Thousand Little Adventures',
      description: 'From random cravings to endless playlists, every ordinary day with you became iconic.'
    },
    {
      date: '14 Dec 2026',
      title: 'Celebrating You, Papima!',
      description: 'Here is to another radiant year of dreams coming true for my dearest Puppy Ma.'
    }
  ]
};

/* ==========================================================================
   APP STATE & ENVIRONMENT HELPERS
   ========================================================================== */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

const state = {
  activePreview: CONFIG.previewMode || 'auto',
  unlocked: false,
  musicPlaying: false,
  candlesBlown: false,
  micStream: null,
  micRafId: null,
  letterTyped: false,
  letterTimer: null,
  heroTypeTimer: null,
  carouselIndex: 0,
  lightboxIndex: 0,
  finaleFired: false,
  countdownTimer: null
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

/* ==========================================================================
   DATE MODE ENGINE (BEFORE / ON BIRTHDAY / BELATED)
   ========================================================================== */
function parseLocalDate(isoDate) {
  const [y, m, d] = isoDate.split('-').map(Number);
  return new Date(y, m - 1, d, 0, 0, 0, 0);
}

function getDateEvaluation() {
  const target = parseLocalDate(CONFIG.birthdayDate);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
  const diffDays = Math.round((today.getTime() - target.getTime()) / 86400000);

  let mode;
  if (state.activePreview !== 'auto') {
    mode = state.activePreview;
  } else if (diffDays < 0) {
    mode = 'before';
  } else if (diffDays === 0) {
    mode = 'birthday';
  } else {
    mode = 'belated';
  }

  // If previewing belated before/on the real birthday, display a natural sample day count
  const displayDaysAgo = diffDays > 0 ? diffDays : 4;
  return { mode, target, diffDays, displayDaysAgo };
}

function formatReadableDate(dateObj) {
  return dateObj.toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
}

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  hydrateStaticContent();
  initPreviewBar();
  initThemeToggle();
  initMusicControls();
  initEntranceGate();
  initScrollReveal();
  initParallax();
  initBalloons();
  initCakeInteraction();
  initReasonsCards();
  initTimeline();
  initFlowerGame();
  initClosingSection();
  initInteractivePolish();
  initAmbientCanvases();

  runLoadingSequence();
});

function hydrateStaticContent() {
  $$('.js-name').forEach((el) => (el.textContent = CONFIG.name));
  $$('.js-nickname').forEach((el) => (el.textContent = CONFIG.nickname));
  $('#sender-name-el').textContent = CONFIG.senderName;
  $('#closing-message').textContent = CONFIG.messages.closingMessage;
  $('#lock-target-date').textContent = formatReadableDate(parseLocalDate(CONFIG.birthdayDate));
  $('#game-target-label').textContent = CONFIG.gameTargetScore;
  $('#game-goal').textContent = CONFIG.gameTargetScore;
  $('#bg-music').src = CONFIG.musicFile;
}

/* ==========================================================================
   1. LOADING SCREEN (Blooming Flower + Progress Bar)
   ========================================================================== */
function runLoadingSequence() {
  const screen = $('#loading-screen');
  const fill = $('#loading-fill');
  const percentEl = $('#loading-percent');
  const bar = $('#loading-progressbar');
  document.body.classList.add('locked-scroll');

  let progress = 0;
  const stepMs = prefersReducedMotion ? 10 : 28;
  const stepAmount = prefersReducedMotion ? 25 : 3;

  const timer = setInterval(() => {
    progress = Math.min(100, progress + stepAmount);
    fill.style.width = `${progress}%`;
    percentEl.textContent = `${progress}%`;
    bar.setAttribute('aria-valuenow', String(progress));

    if (progress >= 100) {
      clearInterval(timer);
      setTimeout(() => {
        screen.classList.add('fade-out');
        setTimeout(() => {
          screen.hidden = true;
          applyDateModeView();
        }, 550);
      }, 240);
    }
  }, stepMs);
}

/* ==========================================================================
   MODE ROUTING & PREVIEW BAR
   ========================================================================== */
function initPreviewBar() {
  const bar = $('#preview-bar');
  if (!CONFIG.showPreviewBar) {
    bar.hidden = true;
    return;
  }

  const buttons = $$('.preview-btn');
  const syncActive = () => {
    buttons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.preview === state.activePreview);
    });
  };
  syncActive();

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activePreview = btn.dataset.preview;
      syncActive();
      applyDateModeView();
    });
  });
}

function applyDateModeView() {
  const { mode, target, displayDaysAgo } = getDateEvaluation();
  const lockScreen = $('#countdown-lock-screen');
  const gateScreen = $('#entrance-gate');
  const mainEl = $('#main-experience');

  stopCountdown();

  if (mode === 'before') {
    lockScreen.hidden = false;
    lockScreen.classList.remove('fade-out');
    gateScreen.hidden = true;
    mainEl.hidden = true;
    document.body.classList.add('locked-scroll');
    startCountdown(target);
    return;
  }

  // Modes: "birthday" or "belated"
  lockScreen.hidden = true;

  if (!state.unlocked) {
    gateScreen.hidden = false;
    gateScreen.classList.remove('fade-out');
    mainEl.hidden = true;
    document.body.classList.add('locked-scroll');
  } else {
    gateScreen.hidden = true;
    mainEl.hidden = false;
    document.body.classList.remove('locked-scroll');
  }

  configureCelebrationModeText(mode, displayDaysAgo);
}

function configureCelebrationModeText(mode, daysAgo) {
  const belatedBanner = $('#belated-banner');
  const heroPill = $('#hero-mode-pill');
  const heroBelatedSub = $('#hero-belated-sub');
  const daysBadge = $('#belated-days-badge');
  const apologyEl = $('#belated-apology-text');

  if (mode === 'belated') {
    const unit = daysAgo === 1 ? 'day' : 'days';
    belatedBanner.hidden = false;
    daysBadge.textContent = `💜 ${daysAgo} ${unit} ago`;
    apologyEl.textContent = CONFIG.messages.belatedApology;
    heroPill.textContent = `Belated Celebration • ${daysAgo} ${unit} ago`;
    heroBelatedSub.hidden = false;
    heroBelatedSub.textContent = `${CONFIG.messages.belatedApology} (${daysAgo} ${unit} ago!)`;
    typeHeroGreeting(CONFIG.messages.belatedGreeting);
  } else {
    belatedBanner.hidden = true;
    heroPill.textContent = '14 December • Birthday Celebration';
    heroBelatedSub.hidden = true;
    typeHeroGreeting(CONFIG.messages.birthdayGreeting);
  }
}

/* ==========================================================================
   COUNTDOWN TIMER (BEFORE MODE)
   ========================================================================== */
function startCountdown(targetDate) {
  const update = () => {
    const now = Date.now();
    const diff = Math.max(0, targetDate.getTime() - now);

    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);

    $('#cd-days').textContent = String(days).padStart(2, '0');
    $('#cd-hours').textContent = String(hours).padStart(2, '0');
    $('#cd-minutes').textContent = String(minutes).padStart(2, '0');
    $('#cd-seconds').textContent = String(seconds).padStart(2, '0');

    // Automatically unlock if clock crosses into Dec 14 while page is open
    if (diff === 0 && state.activePreview === 'auto') {
      stopCountdown();
      applyDateModeView();
    }
  };

  update();
  state.countdownTimer = setInterval(update, 1000);
}

function stopCountdown() {
  if (state.countdownTimer) {
    clearInterval(state.countdownTimer);
    state.countdownTimer = null;
  }
}

/* ==========================================================================
   2. ENTRANCE GATE (Password + Slide-to-Unlock)
   ========================================================================== */
function initEntranceGate() {
  const form = $('#password-form');
  const usernameInput = $('#login-username-input');
  const input = $('#secret-password-input');
  const errorEl = $('#password-error');
  const hintBtn = $('#hint-btn');
  const hintText = $('#password-hint');
  const orDivider = $('#gate-or-divider');
  const slideWrap = $('#slide-unlock-wrap');

  if (CONFIG.gateMode === 'password') {
    orDivider.hidden = true;
    slideWrap.hidden = true;
  } else if (CONFIG.gateMode === 'slider') {
    form.hidden = true;
    orDivider.hidden = true;
  }

  hintBtn.addEventListener('click', () => {
    hintText.textContent = CONFIG.passwordHint;
    hintText.hidden = !hintText.hidden;
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const enteredUser = usernameInput.value.trim().toLowerCase();
    const enteredPass = input.value.trim();
    const validUser = enteredUser === CONFIG.username.trim().toLowerCase();
    const validPass = enteredPass === CONFIG.password.trim();

    if (validUser && validPass) {
      errorEl.textContent = '';
      unlockCelebration();
    } else if (!validUser) {
      errorEl.textContent = 'Invalid username. Please check and try again 💜';
      usernameInput.focus();
    } else {
      errorEl.textContent = 'Incorrect password. Try her birthday (DD.MM.YYYY) 💜';
      input.focus();
    }
  });

  // Slide-to-unlock logic (pointer + keyboard)
  const track = $('#slide-track');
  const thumb = $('#slide-thumb');
  const fill = $('#slide-fill');
  let dragging = false;

  const setSlideProgress = (ratio) => {
    const clamped = Math.max(0, Math.min(1, ratio));
    const maxOffset = Math.max(1, track.clientWidth - thumb.offsetWidth - 8);
    const px = clamped * maxOffset;
    thumb.style.transform = `translateX(${px}px)`;
    fill.style.width = `${px + thumb.offsetWidth / 2}px`;
    track.setAttribute('aria-valuenow', String(Math.round(clamped * 100)));

    if (clamped >= 0.9) {
      dragging = false;
      unlockCelebration();
    }
  };

  const handlePointerMove = (clientX) => {
    if (!dragging) return;
    const rect = track.getBoundingClientRect();
    const maxOffset = Math.max(1, rect.width - thumb.offsetWidth - 8);
    const raw = (clientX - rect.left - thumb.offsetWidth / 2) / maxOffset;
    setSlideProgress(raw);
  };

  track.addEventListener('pointerdown', (e) => {
    dragging = true;
    track.setPointerCapture(e.pointerId);
    handlePointerMove(e.clientX);
  });

  track.addEventListener('pointermove', (e) => handlePointerMove(e.clientX));

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    setSlideProgress(0);
  };

  track.addEventListener('pointerup', endDrag);
  track.addEventListener('pointercancel', endDrag);

  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setSlideProgress(1);
    }
  });
}

function unlockCelebration() {
  if (state.unlocked) return;
  state.unlocked = true;

  const gate = $('#entrance-gate');
  const main = $('#main-experience');
  gate.classList.add('fade-out');

  setTimeout(() => {
    gate.hidden = true;
    main.hidden = false;
    document.body.classList.remove('locked-scroll');
    const { mode, displayDaysAgo } = getDateEvaluation();
    configureCelebrationModeText(mode, displayDaysAgo);
    launchFireworksBurst(5);
    launchConfettiBurst(85);
  }, 500);
}

/* ==========================================================================
   3 & 4. HERO TYPEWRITER, SURPRISE BUTTON, BALLOONS & PARALLAX
   ========================================================================== */
function typeHeroGreeting(text) {
  const targetEl = $('#hero-typewriter');
  if (state.heroTypeTimer) clearInterval(state.heroTypeTimer);

  if (prefersReducedMotion) {
    targetEl.textContent = text;
    return;
  }

  targetEl.textContent = '';
  const chars = Array.from(text); // Handles emoji codepoints cleanly
  let i = 0;

  state.heroTypeTimer = setInterval(() => {
    targetEl.textContent += chars[i];
    i += 1;
    if (i >= chars.length) {
      clearInterval(state.heroTypeTimer);
      state.heroTypeTimer = null;
    }
  }, 70);
}

function initBalloons() {
  const container = $('#balloons-layer');
  const palette = [
    'radial-gradient(circle at 30% 30%, #ffffff, #a855f7)',
    'radial-gradient(circle at 30% 30%, #f5d0fe, #7c3aed)',
    'radial-gradient(circle at 30% 30%, #ffffff, #c084fc)',
    'radial-gradient(circle at 30% 30%, #fae8ff, #9333ea)'
  ];

  const count = isTouchDevice ? 8 : 13;
  for (let i = 0; i < count; i += 1) {
    const b = document.createElement('div');
    b.className = 'balloon';
    b.style.left = `${4 + (i * 92) / count}%`;
    b.style.background = palette[i % palette.length];
    b.style.animationDuration = `${12 + (i % 6) * 2.4}s`;
    b.style.animationDelay = `${-(i * 1.7)}s`;
    b.title = 'Pop me!';

    b.addEventListener('click', (e) => {
      b.classList.add('popped');
      launchConfettiBurst(24, e.clientX, e.clientY);
      setTimeout(() => b.classList.remove('popped'), 2600);
    });

    container.appendChild(b);
  }
}

function initParallax() {
  if (prefersReducedMotion) return;
  const layers = $$('.parallax-layer');
  let rafPending = false;
  let lastX = 0;
  let lastY = 0;

  const updateLayers = () => {
    rafPending = false;
    const scrollOffset = window.scrollY;
    layers.forEach((layer) => {
      const depth = parseFloat(layer.dataset.depth || '0.2');
      const tx = lastX * depth * 32;
      const ty = lastY * depth * 26 + scrollOffset * depth * 0.18;
      layer.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
    });
  };

  window.addEventListener(
    'mousemove',
    (e) => {
      lastX = (e.clientX / window.innerWidth - 0.5) * 2;
      lastY = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(updateLayers);
      }
    },
    { passive: true }
  );

  window.addEventListener(
    'scroll',
    () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(updateLayers);
      }
    },
    { passive: true }
  );
}

/* ==========================================================================
   MUSIC ENGINE (Audio Element + Web Audio Fallback)
   ========================================================================== */
let synthCtx = null;
let synthTimer = null;

function initMusicControls() {
  const toggleBtn = $('#music-toggle');
  const heroBtn = $('#hero-music-btn');
  const surpriseBtn = $('#surprise-btn');

  toggleBtn.addEventListener('click', toggleMusic);
  heroBtn.addEventListener('click', toggleMusic);

  surpriseBtn.addEventListener('click', () => {
    launchFireworksBurst(7);
    launchConfettiBurst(120);
    if (!state.musicPlaying) {
      startMusic();
    }
  });
}

function toggleMusic() {
  if (state.musicPlaying) {
    stopMusic();
  } else {
    startMusic();
  }
}

function startMusic() {
  const audio = $('#bg-music');
  state.musicPlaying = true;
  updateMusicUI(true);

  const playPromise = audio.play();
  if (playPromise && typeof playPromise.catch === 'function') {
    playPromise.catch(() => {
      // Fallback to gentle built-in Web Audio music-box chime
      startSynthMelody();
    });
  }
}

function stopMusic() {
  const audio = $('#bg-music');
  state.musicPlaying = false;
  audio.pause();
  stopSynthMelody();
  updateMusicUI(false);
}

function updateMusicUI(playing) {
  $('#music-toggle').setAttribute('aria-pressed', String(playing));
  $('#music-icon').textContent = playing ? '⏸️' : '🎵';
  $('#music-label').textContent = playing ? 'Pause Music' : 'Play Music';
  $('#hero-music-btn').textContent = playing ? '⏸️ Pause Birthday Song' : '🎵 Play Birthday Song';
}

function startSynthMelody() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  if (!synthCtx) synthCtx = new AudioCtx();
  if (synthCtx.state === 'suspended') synthCtx.resume();

  const notes = [392, 392, 440, 392, 523.25, 493.88, 392, 392, 440, 392, 587.33, 523.25];
  let idx = 0;

  const playNext = () => {
    if (!state.musicPlaying) return;
    const osc = synthCtx.createOscillator();
    const gain = synthCtx.createGain();
    osc.type = 'sine';
    osc.frequency.value = notes[idx % notes.length];
    gain.gain.setValueAtTime(0.001, synthCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.12, synthCtx.currentTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, synthCtx.currentTime + 0.48);
    osc.connect(gain);
    gain.connect(synthCtx.destination);
    osc.start();
    osc.stop(synthCtx.currentTime + 0.5);
    idx += 1;
  };

  playNext();
  synthTimer = setInterval(playNext, 520);
}

function stopSynthMelody() {
  if (synthTimer) {
    clearInterval(synthTimer);
    synthTimer = null;
  }
}

/* ==========================================================================
   5. AGE LEVEL-UP, 7. HEARTFELT LETTER & SCROLL OBSERVERS
   ========================================================================== */
function initScrollReveal() {
  const revealEls = $$('.reveal-section');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in-view');

        if (entry.target.id === 'level-up') {
          animateAgeLevelUp();
        } else if (entry.target.id === 'letter-section' && !state.letterTyped) {
          startLetterTypewriter();
        } else if (entry.target.id === 'closing-section' && !state.finaleFired) {
          state.finaleFired = true;
          launchFireworksBurst(5);
        }
      });
    },
    { threshold: 0.18 }
  );

  revealEls.forEach((el) => observer.observe(el));

  $('#skip-letter-btn').addEventListener('click', () => {
    if (state.letterTimer) clearInterval(state.letterTimer);
    state.letterTyped = true;
    renderFormattedLetter(CONFIG.messages.letter, $('#letter-body'));
    $('#skip-letter-btn').hidden = true;
  });
}

let ageAnimated = false;
function animateAgeLevelUp() {
  if (ageAnimated) return;
  ageAnimated = true;

  const counterEl = $('#age-counter');
  const xpFill = $('#xp-fill');
  const targetAge = Number(CONFIG.age) || 21;

  xpFill.style.width = '100%';

  if (prefersReducedMotion) {
    counterEl.textContent = String(targetAge);
    return;
  }

  let current = 0;
  const duration = 1200;
  const start = performance.now();

  const tick = (now) => {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    current = Math.round(eased * targetAge);
    counterEl.textContent = String(current);
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function renderFormattedLetter(rawText, targetEl) {
  const escaped = rawText
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  const html = escaped
    .replace(/^# (.+)$/gm, '<strong style="font-size:1.25em;display:inline-block;margin-bottom:0.25rem;color:#fde68a;">$1</strong>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  targetEl.innerHTML = html;
}

function startLetterTypewriter() {
  state.letterTyped = true;
  const bodyEl = $('#letter-body');
  const rawText = CONFIG.messages.letter;

  if (prefersReducedMotion) {
    renderFormattedLetter(rawText, bodyEl);
    $('#skip-letter-btn').hidden = true;
    return;
  }

  const plainChars = Array.from(rawText.replace(/^# /gm, '').replace(/\*\*/g, ''));
  let index = 0;
  bodyEl.textContent = '';

  state.letterTimer = setInterval(() => {
    bodyEl.textContent += plainChars[index];
    index += 1;
    if (index >= plainChars.length) {
      clearInterval(state.letterTimer);
      state.letterTimer = null;
      renderFormattedLetter(rawText, bodyEl);
      $('#skip-letter-btn').hidden = true;
    }
  }, 18);
}

/* ==========================================================================
   6. INTERACTIVE 3D CAKE (Web Audio Mic Blow + Click Fallback)
   ========================================================================== */
function initCakeInteraction() {
  const cakeWrapper = $('#cake-interactive');
  const clickBtn = $('#click-blow-btn');
  const micBtn = $('#mic-blow-btn');
  const relightBtn = $('#relight-btn');

  const blowCandles = () => {
    if (state.candlesBlown) return;
    state.candlesBlown = true;
    $('#candles-row').classList.add('blown');
    $('#cake-wish-result').textContent = CONFIG.messages.cakeWish;
    relightBtn.hidden = false;
    stopMicListening();

    const rect = cakeWrapper.getBoundingClientRect();
    launchConfettiBurst(110, rect.left + rect.width / 2, rect.top + rect.height / 3);
    launchFireworksBurst(4);
  };

  cakeWrapper.addEventListener('click', blowCandles);
  cakeWrapper.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      blowCandles();
    }
  });
  clickBtn.addEventListener('click', blowCandles);

  relightBtn.addEventListener('click', () => {
    state.candlesBlown = false;
    $('#candles-row').classList.remove('blown');
    $('#cake-wish-result').textContent = '';
    relightBtn.hidden = true;
  });

  micBtn.addEventListener('click', async () => {
    if (state.candlesBlown) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      $('#cake-wish-result').textContent = 'Mic not supported here — tap the cake or click "Tap to Blow Candles"!';
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      state.micStream = stream;
      $('#mic-meter-wrap').hidden = false;
      $('#mic-status').textContent = 'Blow gently toward your microphone... 💨';

      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const data = new Uint8Array(analyser.frequencyBinCount);
      let sustainedFrames = 0;

      const checkBlow = () => {
        if (state.candlesBlown || !state.micStream) return;
        analyser.getByteFrequencyData(data);

        // Low-frequency wind energy (blowing into a mic peaks in lower bins)
        let sum = 0;
        const bins = 24;
        for (let i = 0; i < bins; i += 1) sum += data[i];
        const avg = sum / bins;
        const pct = Math.min(100, Math.round((avg / 140) * 100));
        $('#mic-bar-fill').style.width = `${pct}%`;

        if (avg > 68) {
          sustainedFrames += 1;
          if (sustainedFrames >= 6) {
            blowCandles();
            return;
          }
        } else {
          sustainedFrames = Math.max(0, sustainedFrames - 1);
        }

        state.micRafId = requestAnimationFrame(checkBlow);
      };

      state.micRafId = requestAnimationFrame(checkBlow);
    } catch {
      $('#mic-meter-wrap').hidden = true;
      $('#cake-wish-result').textContent = 'Microphone access declined — just tap the cake to blow out the candles! 💜';
    }
  });
}

function stopMicListening() {
  if (state.micRafId) {
    cancelAnimationFrame(state.micRafId);
    state.micRafId = null;
  }
  if (state.micStream) {
    state.micStream.getTracks().forEach((track) => track.stop());
    state.micStream = null;
  }
  $('#mic-meter-wrap').hidden = true;
}

/* ==========================================================================
   9. "REASONS I LOVE YOU" FLIP CARDS
   ========================================================================== */
function initReasonsCards() {
  const grid = $('#reasons-grid');
  CONFIG.reasons.forEach((item, idx) => {
    const card = document.createElement('div');
    card.className = 'flip-card';
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-pressed', 'false');
    card.setAttribute('aria-label', `Reason ${idx + 1}. Press to flip`);

    card.innerHTML = `
      <div class="flip-inner">
        <div class="flip-face flip-front">
          <svg class="flip-front-icon" aria-hidden="true"><use href="${item.icon}" /></svg>
          <span class="flip-front-num">Reason #${idx + 1}</span>
          <span class="flip-front-hint">Tap to reveal 💜</span>
        </div>
        <div class="flip-face flip-back">
          <p>${item.text}</p>
        </div>
      </div>
    `;

    const toggleFlip = () => {
      const flipped = card.classList.toggle('flipped');
      card.setAttribute('aria-pressed', String(flipped));
    };

    card.addEventListener('click', toggleFlip);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleFlip();
      }
    });

    grid.appendChild(card);
  });
}

/* ==========================================================================
   10. VERTICAL ANIMATED TIMELINE
   ========================================================================== */
function initTimeline() {
  const list = $('#timeline-list');
  CONFIG.timelineItems.forEach((item) => {
    const row = document.createElement('article');
    row.className = 'timeline-item';
    row.innerHTML = `
      <div class="timeline-node" aria-hidden="true"></div>
      <div class="timeline-content glass-card tilt-card">
        <span class="timeline-date">${item.date}</span>
        <h3 class="timeline-title">${item.title}</h3>
        <p class="timeline-desc">${item.description}</p>
      </div>
    `;
    list.appendChild(row);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  $$('.timeline-item').forEach((item) => observer.observe(item));
}

/* ==========================================================================
   11. MINI GAME: "CATCH THE FALLING FLOWERS"
   ========================================================================== */
function initFlowerGame() {
  const canvas = $('#flower-game-canvas');
  const ctx = canvas.getContext('2d');
  const overlay = $('#game-overlay');
  const overlayTitle = $('.game-overlay-title');
  const overlayMsg = $('#game-overlay-msg');
  const startBtn = $('#game-start-btn');
  const playBtn = $('#game-play-btn');
  const scoreEl = $('#game-score');
  const livesEl = $('#game-lives');

  const game = {
    running: false,
    score: 0,
    lives: 3,
    basketX: canvas.width / 2,
    basketW: 96,
    basketH: 26,
    items: [],
    sparkles: [],
    lastSpawn: 0,
    keys: { left: false, right: false },
    rafId: null
  };

  const resetAndStart = () => {
    game.running = true;
    game.score = 0;
    game.lives = 3;
    game.items = [];
    game.sparkles = [];
    game.basketX = canvas.width / 2;
    game.lastSpawn = performance.now();
    scoreEl.textContent = '0';
    livesEl.textContent = '3';
    overlay.hidden = true;
    if (game.rafId) cancelAnimationFrame(game.rafId);
    game.rafId = requestAnimationFrame(loop);
  };

  startBtn.addEventListener('click', resetAndStart);
  playBtn.addEventListener('click', resetAndStart);

  // Pointer & touch movement
  const moveBasketToClientX = (clientX) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const x = (clientX - rect.left) * scaleX;
    game.basketX = Math.max(game.basketW / 2, Math.min(canvas.width - game.basketW / 2, x));
  };

  canvas.addEventListener('pointermove', (e) => {
    if (game.running) moveBasketToClientX(e.clientX);
  });
  canvas.addEventListener('pointerdown', (e) => {
    if (game.running) moveBasketToClientX(e.clientX);
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') game.keys.left = true;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') game.keys.right = true;
  });
  window.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') game.keys.left = false;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') game.keys.right = false;
  });

  function spawnItem() {
    const roll = Math.random();
    let type = 'lavender';
    let points = 1;
    let color = '#d8b4fe';

    if (roll < 0.16) {
      type = 'storm';
      points = 0;
      color = '#64748b';
    } else if (roll < 0.3) {
      type = 'golden';
      points = 3;
      color = '#fde68a';
    } else if (roll < 0.65) {
      type = 'blossom';
      points = 1;
      color = '#f5d0fe';
    }

    game.items.push({
      x: 28 + Math.random() * (canvas.width - 56),
      y: -22,
      r: type === 'golden' ? 16 : 14,
      speed: 2.1 + Math.random() * 1.9,
      type,
      points,
      color,
      rot: Math.random() * Math.PI * 2
    });
  }

  function drawFlowerItem(item) {
    ctx.save();
    ctx.translate(item.x, item.y);
    ctx.rotate(item.rot);

    if (item.type === 'storm') {
      ctx.fillStyle = '#475569';
      ctx.beginPath();
      ctx.arc(-6, 2, 9, 0, Math.PI * 2);
      ctx.arc(6, 2, 9, 0, Math.PI * 2);
      ctx.arc(0, -4, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fde047';
      ctx.fillRect(-1.5, 6, 3, 9);
    } else {
      ctx.fillStyle = item.color;
      for (let p = 0; p < 5; p += 1) {
        ctx.rotate((Math.PI * 2) / 5);
        ctx.beginPath();
        ctx.ellipse(0, -8, 4.5, 8, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = item.type === 'golden' ? '#ffffff' : '#fde047';
      ctx.beginPath();
      ctx.arc(0, 0, 4.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function endGame(won) {
    game.running = false;
    overlay.hidden = false;
    if (won) {
      overlayTitle.textContent = 'You Won, Puppy Ma! 🌸';
      overlayMsg.textContent = CONFIG.messages.gameWinMessage;
      playBtn.textContent = 'Play Again 💜';
      launchFireworksBurst(5);
      launchConfettiBurst(90);
    } else {
      overlayTitle.textContent = 'Almost There!';
      overlayMsg.textContent = `You caught ${game.score} blooms! Try again to unlock the secret note.`;
      playBtn.textContent = 'Try Again 🌸';
    }
  }

  function loop(now) {
    if (!game.running) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (game.keys.left) game.basketX -= 6.5;
    if (game.keys.right) game.basketX += 6.5;
    game.basketX = Math.max(game.basketW / 2, Math.min(canvas.width - game.basketW / 2, game.basketX));

    if (now - game.lastSpawn > 650) {
      spawnItem();
      game.lastSpawn = now;
    }

    const basketTop = canvas.height - 42;

    for (let i = game.items.length - 1; i >= 0; i -= 1) {
      const it = game.items[i];
      it.y += it.speed;
      it.rot += 0.025;
      drawFlowerItem(it);

      const caughtX = Math.abs(it.x - game.basketX) <= game.basketW / 2 + 10;
      const caughtY = it.y + it.r >= basketTop && it.y - it.r <= basketTop + game.basketH;

      if (caughtX && caughtY) {
        game.items.splice(i, 1);
        if (it.type === 'storm') {
          game.lives -= 1;
          livesEl.textContent = String(game.lives);
          if (game.lives <= 0) {
            endGame(false);
            return;
          }
        } else {
          game.score += it.points;
          scoreEl.textContent = String(game.score);
          for (let s = 0; s < 6; s += 1) {
            game.sparkles.push({
              x: it.x,
              y: basketTop,
              vx: (Math.random() - 0.5) * 4,
              vy: -1 - Math.random() * 2.5,
              life: 1,
              color: it.color
            });
          }
          if (game.score >= CONFIG.gameTargetScore) {
            endGame(true);
            return;
          }
        }
      } else if (it.y > canvas.height + 24) {
        game.items.splice(i, 1);
      }
    }

    // Sparkles
    for (let i = game.sparkles.length - 1; i >= 0; i -= 1) {
      const sp = game.sparkles[i];
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.life -= 0.04;
      if (sp.life <= 0) {
        game.sparkles.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = sp.life;
      ctx.fillStyle = sp.color;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    // Draw glowing lavender basket
    const bx = game.basketX - game.basketW / 2;
    const grad = ctx.createLinearGradient(bx, basketTop, bx + game.basketW, basketTop + game.basketH);
    grad.addColorStop(0, '#c084fc');
    grad.addColorStop(0.5, '#f3e8ff');
    grad.addColorStop(1, '#7c3aed');
    ctx.fillStyle = grad;
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(bx, basketTop, game.basketW, game.basketH, [6, 6, 16, 16]);
    } else {
      ctx.rect(bx, basketTop, game.basketW, game.basketH);
    }
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();

    game.rafId = requestAnimationFrame(loop);
  }
}

/* ==========================================================================
   12. CLOSING FINALE & THEME TOGGLE
   ========================================================================== */
function initClosingSection() {
  $('#finale-fireworks-btn').addEventListener('click', () => {
    launchFireworksBurst(10);
    launchConfettiBurst(140);
  });
}

function initThemeToggle() {
  const btn = $('#theme-toggle');
  const label = $('#theme-label');
  const root = document.documentElement;

  btn.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'midnight' ? 'lavender' : 'midnight';
    root.setAttribute('data-theme', next);
    label.textContent = next === 'midnight' ? 'Amethyst' : 'Lavender';
  });
}

/* ==========================================================================
   ADVANCED POLISH: CUSTOM CURSOR, SPARKLE TRAIL, CARD TILT & MAGNETIC BUTTONS
   ========================================================================== */
function initInteractivePolish() {
  if (prefersReducedMotion || isTouchDevice) return;

  document.body.classList.add('custom-cursor-active');
  const cursor = $('#custom-cursor');
  const trailCanvas = $('#cursor-canvas');
  const tCtx = trailCanvas.getContext('2d');
  const particles = [];

  const resizeTrail = () => {
    trailCanvas.width = window.innerWidth;
    trailCanvas.height = window.innerHeight;
  };
  resizeTrail();
  window.addEventListener('resize', resizeTrail);

  window.addEventListener(
    'mousemove',
    (e) => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;

      const target = e.target;
      const interactive = target.closest('a, button, [role="button"], input, .carousel-slide');
      cursor.classList.toggle('cursor-hover', Boolean(interactive));

      if (particles.length < 48) {
        particles.push({
          x: e.clientX,
          y: e.clientY,
          vx: (Math.random() - 0.5) * 1.2,
          vy: 0.4 + Math.random() * 1.2,
          size: 2 + Math.random() * 3.5,
          life: 1,
          color: Math.random() > 0.4 ? '#e9d5ff' : '#fde68a'
        });
      }
    },
    { passive: true }
  );

  const renderTrail = () => {
    if (!document.hidden && particles.length > 0) {
      tCtx.clearRect(0, 0, trailCanvas.width, trailCanvas.height);
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.035;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        tCtx.globalAlpha = p.life;
        tCtx.fillStyle = p.color;
        tCtx.beginPath();
        tCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        tCtx.fill();
      }
      tCtx.globalAlpha = 1;
    } else if (particles.length === 0) {
      tCtx.clearRect(0, 0, trailCanvas.width, trailCanvas.height);
    }
    requestAnimationFrame(renderTrail);
  };
  requestAnimationFrame(renderTrail);

  // Subtle 3D card tilt
  $$('.tilt-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
      const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // Magnetic buttons
  $$('.magnetic').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

/* ==========================================================================
   AMBIENT FALLING PETALS + FIREWORKS & CONFETTI CANVASES
   ========================================================================== */
const fxParticles = [];

function initAmbientCanvases() {
  const petalsCanvas = $('#petals-canvas');
  const pCtx = petalsCanvas.getContext('2d');
  const fwCanvas = $('#fireworks-canvas');
  const fwCtx = fwCanvas.getContext('2d');

  const resize = () => {
    petalsCanvas.width = window.innerWidth;
    petalsCanvas.height = window.innerHeight;
    fwCanvas.width = window.innerWidth;
    fwCanvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener('resize', resize);

  // Ambient falling petals
  const petalCount = prefersReducedMotion ? 0 : isTouchDevice ? 18 : 30;
  const petals = Array.from({ length: petalCount }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: 5 + Math.random() * 6,
    vy: 0.7 + Math.random() * 1.1,
    vx: -0.4 + Math.random() * 0.8,
    rot: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.03,
    color: ['#f3e8ff', '#e9d5ff', '#d8b4fe', '#fae8ff'][Math.floor(Math.random() * 4)]
  }));

  const tick = () => {
    if (!document.hidden) {
      // Draw falling petals
      pCtx.clearRect(0, 0, petalsCanvas.width, petalsCanvas.height);
      petals.forEach((p) => {
        p.x += p.vx + Math.sin(p.y * 0.01) * 0.35;
        p.y += p.vy;
        p.rot += p.vRot;
        if (p.y > petalsCanvas.height + 20) {
          p.y = -20;
          p.x = Math.random() * petalsCanvas.width;
        }
        pCtx.save();
        pCtx.translate(p.x, p.y);
        pCtx.rotate(p.rot);
        pCtx.globalAlpha = 0.65;
        pCtx.fillStyle = p.color;
        pCtx.beginPath();
        pCtx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2);
        pCtx.fill();
        pCtx.restore();
      });

      // Draw fireworks & confetti particles
      fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
      for (let i = fxParticles.length - 1; i >= 0; i -= 1) {
        const fp = fxParticles[i];
        fp.x += fp.vx;
        fp.y += fp.vy;
        fp.vy += fp.gravity;
        fp.vx *= 0.985;
        fp.life -= fp.decay;

        if (fp.life <= 0) {
          fxParticles.splice(i, 1);
          continue;
        }

        fwCtx.save();
        fwCtx.globalAlpha = Math.max(0, fp.life);
        fwCtx.fillStyle = fp.color;
        if (fp.shape === 'rect') {
          fwCtx.translate(fp.x, fp.y);
          fwCtx.rotate(fp.rot || 0);
          fp.rot = (fp.rot || 0) + 0.1;
          fwCtx.fillRect(-fp.size / 2, -fp.size / 2, fp.size, fp.size * 0.6);
        } else {
          fwCtx.beginPath();
          fwCtx.arc(fp.x, fp.y, fp.size, 0, Math.PI * 2);
          fwCtx.fill();
        }
        fwCtx.restore();
      }
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function launchFireworksBurst(burstCount = 5) {
  if (prefersReducedMotion) return;
  const colors = ['#ffffff', '#e9d5ff', '#c084fc', '#a855f7', '#fde68a', '#f5d0fe'];

  for (let b = 0; b < burstCount; b += 1) {
    setTimeout(() => {
      const cx = window.innerWidth * (0.15 + Math.random() * 0.7);
      const cy = window.innerHeight * (0.14 + Math.random() * 0.42);
      const count = 42;

      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.15;
        const speed = 2 + Math.random() * 5.2;
        fxParticles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          gravity: 0.06,
          size: 2.2 + Math.random() * 2.5,
          life: 1,
          decay: 0.015 + Math.random() * 0.01,
          color: colors[Math.floor(Math.random() * colors.length)],
          shape: 'circle'
        });
      }
    }, b * 240);
  }
}

function launchConfettiBurst(count = 80, originX = window.innerWidth / 2, originY = window.innerHeight * 0.35) {
  if (prefersReducedMotion) return;
  const colors = ['#ffffff', '#e9d5ff', '#c084fc', '#7c3aed', '#fde68a', '#f0abfc'];

  for (let i = 0; i < count; i += 1) {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.4;
    const speed = 3 + Math.random() * 7;
    fxParticles.push({
      x: originX,
      y: originY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.5,
      gravity: 0.14,
      size: 6 + Math.random() * 6,
      life: 1,
      decay: 0.009 + Math.random() * 0.007,
      color: colors[Math.floor(Math.random() * colors.length)],
      shape: 'rect',
      rot: Math.random() * Math.PI
    });
  }
}
