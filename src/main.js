/* ==========================================================================
   ROMANTIC GIRLFRIEND DAY - DOWNLOADED KAISE HUA MP3 JS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initRomanticCanvas();
  initKaiseHuaPlayer();
  initCardCustomizer();
  initPhotoGallery();
  initWallpaperSimulator();
  initCardExporter();
  initLoveLetterSection();
  initQuotesAndCalculator();
});

/* ==========================================================================
   1. ROMANTIC CANVAS (FLOATING HEARTS & CELESTIAL SPARKLES)
   ========================================================================== */

let canvas, ctx;
let particles = [];
let mouse = { x: -1000, y: -1000, radius: 150 };

function initRomanticCanvas() {
  canvas = document.getElementById('cosmic-canvas');
  if (!canvas) return;
  ctx = canvas.getContext('2d');

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = -1000;
    mouse.y = -1000;
  });

  window.addEventListener('click', (e) => {
    if (e.target.tagName === 'BUTTON' || e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.closest('.glass-card') || e.target.closest('.modal-container')) {
      return;
    }
    spawnHeartBurst(e.clientX, e.clientY);
  });

  createParticles(65);
  animateCanvas();
}

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

class Particle {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = Math.random() * canvas.width;
    this.y = canvas.height + Math.random() * 100;
    this.size = Math.random() * 10 + 8;
    this.speedY = Math.random() * 0.7 + 0.4;
    this.speedX = (Math.random() - 0.5) * 0.5;
    this.rotation = Math.random() * Math.PI * 2;
    this.rotSpeed = (Math.random() - 0.5) * 0.02;
    this.opacity = Math.random() * 0.7 + 0.3;
    this.isHeart = Math.random() > 0.4;
    this.color = this.isHeart ? '#f43f5e' : '#fbbf24';
  }

  update() {
    this.y -= this.speedY;
    this.x += Math.sin(this.y * 0.01) * 0.5 + this.speedX;
    this.rotation += this.rotSpeed;

    const dx = this.x - mouse.x;
    const dy = this.y - mouse.y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist < mouse.radius) {
      const force = (mouse.radius - dist) / mouse.radius;
      this.x += (dx / dist) * force * 4;
      this.y += (dy / dist) * force * 4;
    }

    if (this.y < -50 || this.x < -50 || this.x > canvas.width + 50) {
      this.reset();
    }
  }

  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation);
    ctx.globalAlpha = this.opacity;

    if (this.isHeart) {
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 12;
      ctx.shadowColor = this.color;
      ctx.beginPath();
      const topCurveHeight = this.size * 0.3;
      ctx.moveTo(0, topCurveHeight);
      ctx.bezierCurveTo(0, 0, -this.size / 2, 0, -this.size / 2, topCurveHeight);
      ctx.bezierCurveTo(-this.size / 2, (this.size + topCurveHeight) / 2, 0, this.size, 0, this.size);
      ctx.bezierCurveTo(0, this.size, this.size / 2, (this.size + topCurveHeight) / 2, this.size / 2, topCurveHeight);
      ctx.bezierCurveTo(this.size / 2, 0, 0, 0, 0, topCurveHeight);
      ctx.fill();
    } else {
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = this.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, this.size / 2, this.size / 3, Math.PI / 4, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }
}

function createParticles(count) {
  particles = [];
  for (let i = 0; i < count; i++) {
    particles.push(new Particle());
  }
}

function spawnHeartBurst(x, y) {
  for (let i = 0; i < 12; i++) {
    const p = new Particle();
    p.x = x;
    p.y = y;
    p.speedY = (Math.random() - 0.5) * 3;
    p.speedX = (Math.random() - 0.5) * 3;
    particles.push(p);
  }
  showToast('❤️ Love Sparkles Released!');
}

function animateCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animateCanvas);
}

/* ==========================================================================
   2. LOCAL MP3 "KAISE HUA" PLAYER (STARTS AT CHORUS PORTION 60 SECONDS)
   ========================================================================== */

function initKaiseHuaPlayer() {
  const audio = document.getElementById('kaise-hua-audio');
  const musicNavBtn = document.getElementById('music-btn');
  const playKaiseHuaBtn = document.getElementById('play-kaise-hua-1min');
  const navIcon = document.getElementById('nav-music-icon');
  const navText = document.getElementById('nav-music-text');

  if (!audio) return;

  function playFromChorus() {
    audio.currentTime = 60; // Start at 60s chorus silently in background
    audio.play().then(() => {
      if (navIcon) navIcon.className = 'fa-solid fa-pause';
      if (navText) navText.textContent = 'Pause Music';
      if (musicNavBtn) musicNavBtn.classList.add('playing');
      showToast('🎶 Playing "Kaise Hua" for Muski!');
      spawnHeartBurst(window.innerWidth / 2, window.innerHeight / 2);
    }).catch(err => {
      console.log('Audio playback error:', err);
    });
  }

  function togglePlayPause() {
    if (audio.paused) {
      if (audio.currentTime < 5) {
        audio.currentTime = 60;
      }
      audio.play().then(() => {
        if (navIcon) navIcon.className = 'fa-solid fa-pause';
        if (navText) navText.textContent = 'Pause Music';
        if (musicNavBtn) musicNavBtn.classList.add('playing');
        showToast('🎶 Playing "Kaise Hua" ❤️');
      });
    } else {
      audio.pause();
      if (navIcon) navIcon.className = 'fa-solid fa-play';
      if (navText) navText.textContent = 'Kaise Hua 🎶';
      if (musicNavBtn) musicNavBtn.classList.remove('playing');
      showToast('⏸️ Audio Paused');
    }
  }

  if (musicNavBtn) musicNavBtn.addEventListener('click', togglePlayPause);
  if (playKaiseHuaBtn) playKaiseHuaBtn.addEventListener('click', playFromChorus);

  audio.addEventListener('play', () => {
    if (navIcon) navIcon.className = 'fa-solid fa-pause';
    if (navText) navText.textContent = 'Pause Music';
    if (musicNavBtn) musicNavBtn.classList.add('playing');
  });

  audio.addEventListener('pause', () => {
    if (navIcon) navIcon.className = 'fa-solid fa-play';
    if (navText) navText.textContent = 'Kaise Hua 🎶';
    if (musicNavBtn) musicNavBtn.classList.remove('playing');
  });
}

/* ==========================================================================
   3. CARD LIVE CUSTOMIZER
   ========================================================================== */

function initCardCustomizer() {
  const modal = document.getElementById('customizer-modal');
  const openBtn = document.getElementById('open-customizer');
  const closeBtn = document.getElementById('close-customizer');
  const saveBtn = document.getElementById('save-card-btn');
  const resetBtn = document.getElementById('reset-card-btn');

  const recipientInput = document.getElementById('recipient-input');
  const messageInput = document.getElementById('message-input');
  const senderInput = document.getElementById('sender-input');
  const heroPhotoSelect = document.getElementById('hero-photo-select');

  const cardRecipientDisplay = document.getElementById('card-recipient-display');
  const cardMessageDisplay = document.getElementById('card-message-display');
  const cardSenderDisplay = document.querySelector('#card-sender-display .sender-name');
  const heroCardImg = document.getElementById('hero-card-img');

  if (openBtn) openBtn.addEventListener('click', () => modal.classList.add('active'));
  if (closeBtn) closeBtn.addEventListener('click', () => modal.classList.remove('active'));

  recipientInput.addEventListener('input', () => {
    cardRecipientDisplay.textContent = recipientInput.value || 'To My Dearest Muski (Garima Verma) ❤️';
  });

  messageInput.addEventListener('input', () => {
    cardMessageDisplay.textContent = messageInput.value || 'Happy Girlfriend Day, my Muski.';
  });

  senderInput.addEventListener('input', () => {
    cardSenderDisplay.textContent = senderInput.value || 'Your Lalla';
  });

  heroPhotoSelect.addEventListener('change', (e) => {
    if (heroCardImg) heroCardImg.src = e.target.value;
  });

  document.querySelectorAll('.font-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.font-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const font = btn.dataset.font;
      cardMessageDisplay.style.fontFamily = `'${font}', serif`;
    });
  });

  saveBtn.addEventListener('click', () => {
    modal.classList.remove('active');
    showToast('❤️ Custom Card Updated for Muski!');
  });

  resetBtn.addEventListener('click', () => {
    recipientInput.value = 'To My Dearest Muski (Garima Verma) ❤️';
    messageInput.value = 'In every universe and across every cosmic realm, my soul finds its rest in you. Like divine love floating beyond time and gravity, holding your hand is my sacred blessing. Happy Girlfriend Day, my dearest Muski. ✨ eternal warmth, forever yours.';
    senderInput.value = 'Your Lalla';
    cardRecipientDisplay.textContent = recipientInput.value;
    cardMessageDisplay.textContent = messageInput.value;
    cardSenderDisplay.textContent = senderInput.value;
    cardMessageDisplay.style.fontFamily = "'Cormorant Garamond', serif";
    if (heroCardImg) heroCardImg.src = '/assets/holding_hands.jpg';
    showToast('Card reset to default love message.');
  });
}

/* ==========================================================================
   4. PHOTO GALLERY & ZOOM MODAL
   ========================================================================== */

function initPhotoGallery() {
  const zoomModal = document.getElementById('zoom-modal');
  const zoomImg = document.getElementById('zoom-img');
  const zoomTitle = document.getElementById('zoom-title');
  const closeZoom = document.getElementById('close-zoom');

  document.querySelectorAll('.artwork-zoom-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      zoomImg.src = btn.dataset.img;
      zoomTitle.textContent = btn.dataset.title;
      zoomModal.classList.add('active');
    });
  });

  if (closeZoom) {
    closeZoom.addEventListener('click', () => zoomModal.classList.remove('active'));
  }
}

/* ==========================================================================
   5. PHONE WALLPAPER SIMULATOR
   ========================================================================== */

function initWallpaperSimulator() {
  const modal = document.getElementById('wallpaper-modal');
  const closeBtn = document.getElementById('close-wallpaper');
  const screenBg = document.getElementById('phone-screen-bg');
  const downloadLink = document.getElementById('wallpaper-download-link');
  const clock = document.getElementById('lockscreen-clock');

  function updateClock() {
    const now = new Date();
    const hrs = String(now.getHours()).padStart(2, '0');
    const mins = String(now.getMinutes()).padStart(2, '0');
    if (clock) clock.textContent = `${hrs}:${mins}`;
  }
  updateClock();
  setInterval(updateClock, 10000);

  document.querySelectorAll('.artwork-wallpaper-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const imgPath = btn.dataset.img;
      screenBg.style.backgroundImage = `url('${imgPath}')`;
      downloadLink.href = imgPath;
      modal.classList.add('active');
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', () => modal.classList.remove('active'));
}

/* ==========================================================================
   6. CARD EXPORTER
   ========================================================================== */

function initCardExporter() {
  const downloadBtn = document.getElementById('download-card-btn');
  const copyTextBtn = document.getElementById('copy-message-btn');
  const shareBtn = document.getElementById('share-link-btn');

  if (copyTextBtn) {
    copyTextBtn.addEventListener('click', () => {
      const msg = document.getElementById('card-message-display').textContent.trim();
      navigator.clipboard.writeText(msg).then(() => {
        showToast('📋 Love text copied to clipboard!');
      });
    });
  }

  if (shareBtn) {
    shareBtn.addEventListener('click', () => {
      if (navigator.share) {
        navigator.share({
          title: 'Happy Girlfriend Day Muski',
          text: document.getElementById('card-message-display').textContent.trim(),
          url: window.location.href
        }).catch(() => {});
      } else {
        navigator.clipboard.writeText(window.location.href).then(() => {
          showToast('🔗 Shareable link copied!');
        });
      }
    });
  }

  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      exportCardWithPhoto();
    });
  }
}

function exportCardWithPhoto() {
  const exportCanvas = document.getElementById('export-canvas');
  const exCtx = exportCanvas.getContext('2d');

  const w = 1200;
  const h = 1200;
  exportCanvas.width = w;
  exportCanvas.height = h;

  const grad = exCtx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#05020a');
  grad.addColorStop(0.5, '#1e0824');
  grad.addColorStop(1, '#08020e');
  exCtx.fillStyle = grad;
  exCtx.fillRect(0, 0, w, h);

  exCtx.strokeStyle = '#fbbf24';
  exCtx.lineWidth = 4;
  exCtx.strokeRect(40, 40, w - 80, h - 80);

  const heroImg = document.getElementById('hero-card-img');
  const imgObj = new Image();
  imgObj.crossOrigin = 'anonymous';
  imgObj.src = heroImg.src;

  imgObj.onload = () => {
    const maxBoxW = 800;
    const maxBoxH = 600;
    const boxX = (w - maxBoxW) / 2;
    const boxY = 80;

    let drawW = maxBoxW;
    let drawH = maxBoxW * (imgObj.height / imgObj.width);
    if (drawH > maxBoxH) {
      drawH = maxBoxH;
      drawW = maxBoxH * (imgObj.width / imgObj.height);
    }
    const drawX = (w - drawW) / 2;
    const drawY = boxY + (maxBoxH - drawH) / 2;

    exCtx.fillStyle = 'rgba(0,0,0,0.7)';
    exCtx.fillRect(boxX, boxY, maxBoxW, maxBoxH);
    exCtx.strokeStyle = 'rgba(251, 191, 36, 0.4)';
    exCtx.lineWidth = 2;
    exCtx.strokeRect(boxX, boxY, maxBoxW, maxBoxH);

    exCtx.drawImage(imgObj, drawX, drawY, drawW, drawH);

    exCtx.fillStyle = '#fbbf24';
    exCtx.font = 'bold 36px serif';
    exCtx.textAlign = 'center';
    const recipient = document.getElementById('card-recipient-display').textContent;
    exCtx.fillText(recipient, w / 2, 740);

    exCtx.fillStyle = '#fff1f2';
    exCtx.font = 'italic 28px serif';
    const rawMsg = document.getElementById('card-message-display').textContent.trim();
    const words = rawMsg.split(' ');
    let line = '';
    let y = 800;
    const maxWidth = w - 280;

    words.forEach(word => {
      const testLine = line + word + ' ';
      const metrics = exCtx.measureText(testLine);
      if (metrics.width > maxWidth && line !== '') {
        exCtx.fillText(line, w / 2, y);
        line = word + ' ';
        y += 44;
      } else {
        line = testLine;
      }
    });
    exCtx.fillText(line, w / 2, y);

    exCtx.fillStyle = '#f43f5e';
    exCtx.font = 'bold 26px serif';
    const sender = document.querySelector('#card-sender-display .sender-name').textContent;
    exCtx.fillText(`Forever Yours, ${sender}`, w / 2, y + 60);

    const link = document.createElement('a');
    link.download = 'muski-lalla-girlfriend-day-card.png';
    link.href = exportCanvas.toDataURL('image/png');
    link.click();

    showToast('📸 Muski & Lalla Card Downloaded!');
  };
}

/* ==========================================================================
   7. SECRET PASSCODE (2130) & RE-LOCK LOVE LETTER SECTION
   ========================================================================== */

function initLoveLetterSection() {
  const passcodeForm = document.getElementById('passcode-form');
  const passcodeInput = document.getElementById('passcode-input');
  const lockedView = document.getElementById('letter-locked-view');
  const unlockedView = document.getElementById('letter-unlocked-view');
  const errorMsg = document.getElementById('passcode-error-msg');
  const relockBtn = document.getElementById('relock-letter-btn');
  const sendBtn = document.getElementById('send-letter-btn');
  const letterTextarea = document.getElementById('letter-input-text');

  // Pre-load default initial letter chip
  addSealedLetterChip("My Dearest Muski,\n\nFrom the moment I held your hand, I knew my heart would never belong to anyone else. Thank you for being my girlfriend, my best friend, and my whole world.\n\nForever & Always Yours, Lalla ✒️");

  if (passcodeForm) {
    passcodeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const code = passcodeInput.value.trim();
      
      // PASSCODE IS 2130
      if (code === '2130') {
        errorMsg.style.display = 'none';
        lockedView.style.display = 'none';
        unlockedView.style.display = 'flex';
        
        spawnHeartBurst(window.innerWidth / 2, window.innerHeight / 2);
        showToast('🔓 Passcode 2130 Correct! Love Letter Unlocked for Muski!');
      } else {
        errorMsg.style.display = 'block';
        passcodeInput.value = '';
        passcodeInput.focus();
        showToast('❌ Incorrect Passcode! Hint: 2130 ❤️');
      }
    });
  }

  // Re-Lock Button Handler
  if (relockBtn) {
    relockBtn.addEventListener('click', () => {
      unlockedView.style.display = 'none';
      lockedView.style.display = 'flex';
      if (passcodeInput) passcodeInput.value = '';
      if (errorMsg) errorMsg.style.display = 'none';
      showToast('🔒 Secret Love Letter Re-Locked!');
    });
  }

  if (sendBtn && letterTextarea) {
    sendBtn.addEventListener('click', () => {
      const text = letterTextarea.value.trim();
      if (text) {
        addSealedLetterChip(text);
        spawnHeartBurst(window.innerWidth / 2, window.innerHeight / 2);
        showToast('✉️ Letter Archived in Muski\'s Collection!');
      }
    });
  }
}

function addSealedLetterChip(text) {
  const chipContainer = document.getElementById('letters-chip-container');
  if (!chipContainer) return;

  const card = document.createElement('div');
  card.className = 'letter-archive-card';
  card.innerHTML = `
    <div style="font-weight:700; color:#fbbf24; margin-bottom:0.4rem;"><i class="fa-solid fa-envelope-open"></i> Unlocked Letter from Lalla:</div>
    <div style="white-space: pre-wrap;">${text}</div>
  `;
  chipContainer.prepend(card);
}

/* ==========================================================================
   8. ROMANTIC QUOTES & LOVE CALCULATOR
   ========================================================================== */

const MUSKI_QUOTES = [
  "\"Garima, you are not just my girlfriend; you are my home, my Muski, and Lalla's answered prayer.\"",
  "\"Holding your hand, my Muski, feels like holding my whole world.\"",
  "\"In every universe, across every lifetime, Lalla will always choose Muski.\"",
  "\"Your laugh is Lalla's favorite sound, and your hand is my favorite place to be.\"",
  "\"With you, my dearest Muski, every single day feels like a sacred divine blessing.\""
];

let quoteIdx = 0;

function initQuotesAndCalculator() {
  const quoteText = document.getElementById('carousel-quote-text');
  const nextBtn = document.getElementById('next-quote-btn');
  const calcBtn = document.getElementById('calc-btn');

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      quoteIdx = (quoteIdx + 1) % MUSKI_QUOTES.length;
      quoteText.textContent = MUSKI_QUOTES[quoteIdx];
    });
  }

  if (calcBtn) {
    calcBtn.addEventListener('click', () => {
      const n1 = document.getElementById('calc-name1').value || 'Lalla';
      const n2 = document.getElementById('calc-name2').value || 'Muski (Garima Verma)';

      const resultBox = document.getElementById('calc-result');
      const scoreNum = resultBox.querySelector('.score-number');
      const scoreText = resultBox.querySelector('.score-text');

      scoreNum.textContent = `100%`;
      scoreText.textContent = `${n1} & ${n2} share a Perfect Soulmate Connection Made in Heaven!`;

      spawnHeartBurst(window.innerWidth / 2, window.innerHeight / 2);
    });
  }
}

/* ==========================================================================
   9. TOAST SYSTEM
   ========================================================================== */

function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
