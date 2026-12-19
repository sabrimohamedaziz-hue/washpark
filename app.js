/* ==========================================================================
   SITE_CONFIG — Paste your official links here to connect all buttons live!
   ========================================================================== */
const SITE_CONFIG = {
  socialName: 'WASH PARK TATAOUINE',
  websiteUrl: 'https://washpark-tataouine.vercel.app/',
  // Example: "21698123456" (country code 216 + number, digits only, no "+" or spaces)
  whatsappNumber: '',
  whatsappMessage: 'Bonjour Wash Park Tataouine, je souhaite avoir des informations.',
  // Paste full URLs when ready, e.g. "https://www.facebook.com/yourpage"
  facebookUrl: '',
  // Paste full URLs when ready, e.g. "https://www.instagram.com/yourprofile"
  instagramUrl: '',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=32.9297,10.4518',
};

const TAGLINE =
  'La 1ère station de lavage auto en libre-service à Tataouine. Lavez quand vous voulez, comme vous voulez.';

const MESSAGES = {
  copiedHandle: 'Nom copié : WASH PARK TATAOUINE',
  copiedPage: 'Lien de la page copié !',
  facebookModalTitle: 'Lien Facebook à relier',
  facebookModalDesc:
    "Le lien officiel Facebook n'est pas encore renseigné sur le site. Vous pouvez rechercher WASH PARK TATAOUINE sur Facebook ou ajouter l'URL dans app.js.",
  facebookSearchCta: 'Rechercher sur Facebook',
  instagramModalTitle: 'Lien Instagram à relier',
  instagramModalDesc:
    "Le lien officiel Instagram n'est pas encore renseigné sur le site. Vous pouvez rechercher WASH PARK TATAOUINE sur Instagram ou ajouter l'URL dans app.js.",
  instagramSearchCta: 'Rechercher sur Instagram',
};

/* ==========================================================================
   DOM References & Helpers
   ========================================================================== */
let toastTimer = null;

const el = {
  snowCanvas: document.getElementById('snow-canvas'),
  copyHandle: document.getElementById('copy-handle'),
  shareBtn: document.getElementById('btn-share'),
  linkWhatsapp: document.getElementById('link-whatsapp'),
  linkFacebook: document.getElementById('link-facebook'),
  linkInstagram: document.getElementById('link-instagram'),
  linkWebsite: document.getElementById('link-website'),
  linkMaps: document.getElementById('link-maps'),
  toast: document.getElementById('toast'),
  modal: document.getElementById('setup-modal'),
  modalClose: document.getElementById('modal-close'),
  modalBadge: document.getElementById('modal-badge'),
  modalTitle: document.getElementById('modal-title'),
  modalDesc: document.getElementById('modal-desc'),
  modalSearchLink: document.getElementById('modal-search-link'),
  modalCopyBtn: document.getElementById('modal-copy-btn'),
  modalConfigKey: document.getElementById('modal-config-key'),
  logoTilt: document.getElementById('logo-tilt'),
};

function showToast(message) {
  el.toast.textContent = message;
  el.toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.toast.classList.remove('is-visible');
  }, 2400);
}

async function copyText(text, successMsg) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const area = document.createElement('textarea');
      area.value = text;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      area.remove();
    }
    showToast(successMsg);
  } catch {
    showToast(text);
  }
}

function buildWhatsappUrl() {
  const digits = (SITE_CONFIG.whatsappNumber || '').replace(/\D/g, '');
  const text = encodeURIComponent(SITE_CONFIG.whatsappMessage);
  return digits ? `https://wa.me/${digits}?text=${text}` : `https://wa.me/?text=${text}`;
}

function applyLinks() {
  el.linkWhatsapp.href = buildWhatsappUrl();
  el.linkWebsite.href = SITE_CONFIG.websiteUrl;
  el.linkMaps.href = SITE_CONFIG.mapsUrl;

  if (SITE_CONFIG.facebookUrl) {
    el.linkFacebook.href = SITE_CONFIG.facebookUrl;
    el.linkFacebook.dataset.configured = 'true';
  } else {
    el.linkFacebook.href = `https://www.facebook.com/search/top?q=${encodeURIComponent(SITE_CONFIG.socialName)}`;
    el.linkFacebook.dataset.configured = 'false';
  }

  if (SITE_CONFIG.instagramUrl) {
    el.linkInstagram.href = SITE_CONFIG.instagramUrl;
    el.linkInstagram.dataset.configured = 'true';
  } else {
    el.linkInstagram.href = `https://www.instagram.com/explore/search/keyword/?q=${encodeURIComponent(SITE_CONFIG.socialName)}`;
    el.linkInstagram.dataset.configured = 'false';
  }
}

function openUnconfiguredModal(platform) {
  const isFb = platform === 'facebook';

  el.modalBadge.className = `modal-badge modal-badge--${platform}`;
  el.modalBadge.innerHTML = isFb
    ? '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.09 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.79-4.7 4.53-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.95.93-1.95 1.89v2.26h3.32l-.53 3.49h-2.8V24C19.61 23.09 24 18.1 24 12.07Z"/></svg>'
    : '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.43.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.43.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.72 3.72 0 0 1-1.38-.9 3.72 3.72 0 0 1-.9-1.38c-.16-.43-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.43-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07ZM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.88 5.88 0 0 0-2.13 1.38A5.88 5.88 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.8.72 1.47 1.38 2.13a5.88 5.88 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56 1.28.06 1.69.07 4.95.07s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.88 5.88 0 0 0 2.13-1.38 5.88 5.88 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.88 5.88 0 0 0-1.38-2.13A5.88 5.88 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32Zm0 10.16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.41-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88Z"/></svg>';

  el.modalTitle.textContent = isFb ? MESSAGES.facebookModalTitle : MESSAGES.instagramModalTitle;
  el.modalDesc.textContent = isFb ? MESSAGES.facebookModalDesc : MESSAGES.instagramModalDesc;
  el.modalSearchLink.textContent = isFb ? MESSAGES.facebookSearchCta : MESSAGES.instagramSearchCta;
  el.modalSearchLink.href = isFb
    ? `https://www.facebook.com/search/top?q=${encodeURIComponent(SITE_CONFIG.socialName)}`
    : `https://www.instagram.com/explore/search/keyword/?q=${encodeURIComponent(SITE_CONFIG.socialName)}`;
  el.modalConfigKey.textContent = isFb ? 'facebookUrl' : 'instagramUrl';

  if (typeof el.modal.showModal === 'function') {
    el.modal.showModal();
  }
}

/* ==========================================================================
   Event Wiring
   ========================================================================== */
el.copyHandle.addEventListener('click', () => {
  copyText(SITE_CONFIG.socialName, MESSAGES.copiedHandle);
});

el.modalCopyBtn.addEventListener('click', () => {
  copyText(SITE_CONFIG.socialName, MESSAGES.copiedHandle);
});

el.modalClose.addEventListener('click', () => {
  el.modal.close();
});

el.modal.addEventListener('click', (event) => {
  if (event.target === el.modal) el.modal.close();
});

el.linkFacebook.addEventListener('click', (event) => {
  if (el.linkFacebook.dataset.configured !== 'true') {
    event.preventDefault();
    openUnconfiguredModal('facebook');
  }
});

el.linkInstagram.addEventListener('click', (event) => {
  if (el.linkInstagram.dataset.configured !== 'true') {
    event.preventDefault();
    openUnconfiguredModal('instagram');
  }
});

el.shareBtn.addEventListener('click', async () => {
  const shareData = {
    title: SITE_CONFIG.socialName,
    text: TAGLINE,
    url: window.location.href.startsWith('http') ? window.location.href : SITE_CONFIG.websiteUrl,
  };
  if (navigator.share) {
    try {
      await navigator.share(shareData);
      return;
    } catch {
      // User cancelled or share unsupported for file:// URL
    }
  }
  copyText(shareData.url, MESSAGES.copiedPage);
});

// Subtle interactive 3D tilt on logo
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!prefersReduced && el.logoTilt) {
  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      const rect = el.logoTilt.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) / window.innerWidth;
      const dy = (e.clientY - (rect.top + rect.height / 2)) / window.innerHeight;
      el.logoTilt.style.transform = `perspective(500px) rotateY(${(dx * 18).toFixed(2)}deg) rotateX(${(-dy * 18).toFixed(2)}deg)`;
    },
    { passive: true }
  );
}

/* ==========================================================================
   Always-On Layered Canvas Snow Animation
   ========================================================================== */
const snowCtx = el.snowCanvas.getContext('2d');
let viewW = 0;
let viewH = 0;
let flakes = [];
let pointer = { x: -9999, y: -9999, active: false };
let lastTime = 0;

function resizeSnow() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  viewW = window.innerWidth;
  viewH = window.innerHeight;
  el.snowCanvas.width = Math.floor(viewW * dpr);
  el.snowCanvas.height = Math.floor(viewH * dpr);
  el.snowCanvas.style.width = `${viewW}px`;
  el.snowCanvas.style.height = `${viewH}px`;
  snowCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // Adaptive density so mobile stays silky smooth and desktop feels rich
  const targetCount = Math.min(130, Math.max(58, Math.round((viewW * viewH) / 10500)));
  if (flakes.length === 0) {
    flakes = Array.from({ length: targetCount }, () => createFlake(true));
  } else if (flakes.length < targetCount) {
    while (flakes.length < targetCount) flakes.push(createFlake(true));
  } else if (flakes.length > targetCount) {
    flakes.length = targetCount;
  }
}

function createFlake(randomY = false) {
  const depth = Math.random();
  const isCrystal = depth > 0.72 && Math.random() < 0.34;
  return {
    x: Math.random() * viewW,
    y: randomY ? Math.random() * viewH : -14 - Math.random() * 40,
    radius: isCrystal ? 3.2 + Math.random() * 3.4 : 0.9 + depth * 2.8,
    speedY: 22 + depth * 56 + Math.random() * 14,
    driftX: (Math.random() - 0.5) * 18,
    swayAmp: 0.35 + Math.random() * 0.85,
    swaySpeed: 0.7 + Math.random() * 1.4,
    phase: Math.random() * Math.PI * 2,
    opacity: isCrystal ? 0.42 + depth * 0.36 : 0.24 + depth * 0.46,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.9,
    isCrystal,
    hueShift: Math.random() < 0.22,
  };
}

function drawCrystal(x, y, r, angle, alpha, icyTint) {
  snowCtx.save();
  snowCtx.translate(x, y);
  snowCtx.rotate(angle);
  snowCtx.globalAlpha = alpha;
  snowCtx.strokeStyle = icyTint ? '#bae6fd' : '#ffffff';
  snowCtx.lineWidth = Math.max(0.85, r * 0.16);
  snowCtx.lineCap = 'round';

  for (let i = 0; i < 6; i++) {
    snowCtx.beginPath();
    snowCtx.moveTo(0, 0);
    snowCtx.lineTo(0, -r);
    snowCtx.moveTo(-r * 0.26, -r * 0.56);
    snowCtx.lineTo(0, -r * 0.76);
    snowCtx.lineTo(r * 0.26, -r * 0.56);
    snowCtx.stroke();
    snowCtx.rotate(Math.PI / 3);
  }
  snowCtx.restore();
}

function stepSnow(now) {
  const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0.016;
  lastTime = now;
  const t = now * 0.001;

  snowCtx.clearRect(0, 0, viewW, viewH);

  const breeze = Math.sin(t * 0.35) * 14;

  for (let i = 0; i < flakes.length; i++) {
    const f = flakes[i];
    f.y += f.speedY * dt;
    f.x += (f.driftX + breeze + Math.sin(t * f.swaySpeed + f.phase) * 18 * f.swayAmp) * dt;
    f.angle += f.spin * dt;

    if (pointer.active) {
      const dx = f.x - pointer.x;
      const dy = f.y - pointer.y;
      const distSq = dx * dx + dy * dy;
      const influence = 115;
      if (distSq < influence * influence && distSq > 1) {
        const dist = Math.sqrt(distSq);
        const push = (1 - dist / influence) * 65 * dt;
        f.x += (dx / dist) * push;
        f.y += (dy / dist) * push * 0.45;
      }
    }

    if (f.y > viewH + 18) {
      flakes[i] = createFlake(false);
      continue;
    }
    if (f.x > viewW + 20) f.x = -16;
    if (f.x < -20) f.x = viewW + 16;

    if (f.isCrystal) {
      drawCrystal(f.x, f.y, f.radius, f.angle, f.opacity, f.hueShift);
    } else {
      snowCtx.save();
      snowCtx.globalAlpha = f.opacity;
      if (f.radius > 2.4) {
        const grad = snowCtx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius * 1.45);
        grad.addColorStop(0, f.hueShift ? 'rgba(205,240,255,0.95)' : 'rgba(255,255,255,0.95)');
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        snowCtx.fillStyle = grad;
        snowCtx.beginPath();
        snowCtx.arc(f.x, f.y, f.radius * 1.45, 0, Math.PI * 2);
        snowCtx.fill();
      } else {
        snowCtx.fillStyle = f.hueShift ? '#d6f1ff' : '#ffffff';
        snowCtx.beginPath();
        snowCtx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        snowCtx.fill();
      }
      snowCtx.restore();
    }
  }

  requestAnimationFrame(stepSnow);
}

window.addEventListener('resize', resizeSnow, { passive: true });
window.addEventListener(
  'pointermove',
  (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
  },
  { passive: true }
);
window.addEventListener('pointerleave', () => {
  pointer.active = false;
});

/* ==========================================================================
   Initialize
   ========================================================================== */
applyLinks();
resizeSnow();
requestAnimationFrame(stepSnow);
