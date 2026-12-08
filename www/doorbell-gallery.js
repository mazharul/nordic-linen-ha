// ==============================================================================
// Doorbell Visitor Lightbox & Carousel Gallery Module
// ==============================================================================
(function () {
  'use strict';

  let galleryData = [];
  let currentIndex = 0;
  let overlayEl = null;
  let touchStartX = 0;
  let touchStartY = 0;

  async function loadManifest() {
    try {
      const res = await fetch('/local/doorbell/gallery.json?t=' + Date.now());
      if (res.ok) {
        const data = await res.json();
        if (data && Array.isArray(data.snapshots)) {
          galleryData = data.snapshots;
          return galleryData;
        }
      }
    } catch (e) {
      console.warn('[DoorbellGallery] Could not fetch gallery.json, falling back to sensor', e);
    }

    // Fallback: query HA sensor state if available
    try {
      const hass = (document.querySelector('home-assistant') || {}).hass;
      if (hass && hass.states['sensor.doorbell_snapshots']) {
        const snaps = hass.states['sensor.doorbell_snapshots'].attributes.snapshots;
        if (Array.isArray(snaps) && snaps.length > 0) {
          galleryData = snaps;
          return galleryData;
        }
      }
    } catch (e) {}

    // Fallback if still empty: latest image
    if (galleryData.length === 0) {
      galleryData = [{
        url: '/local/doorbell/doorbell_latest.svg',
        display_date: 'Latest Visitor',
        display_time: ''
      }];
    }
    return galleryData;
  }

  function createOverlay() {
    if (overlayEl) return overlayEl;

    const modal = document.createElement('div');
    modal.id = 'doorbell-gallery-overlay';
    modal.style.cssText = `
      position: fixed;
      inset: 0;
      background: rgba(14, 13, 13, 0.94);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      z-index: 9999999;
      display: none;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      padding: 16px;
      box-sizing: border-box;
      user-select: none;
      font-family: 'Figtree', system-ui, -apple-system, sans-serif;
      color: #FFFFFF;
    `;

    modal.innerHTML = `
      <!-- Top Bar -->
      <div style="display:flex;align-items:center;justify-content:space-between;width:100%;max-width:1100px;z-index:2;">
        <div style="display:flex;align-items:center;gap:12px;">
          <div style="width:36px;height:36px;border-radius:12px;background:rgba(255,255,255,0.12);display:flex;align-items:center;justify-content:center;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
              <circle cx="12" cy="13" r="4"/>
            </svg>
          </div>
          <div>
            <div style="font-family:'Caprasimo',serif;font-size:18px;color:#FFFFFF;line-height:1.2;">Front Doorbell Visitor</div>
            <div id="doorbell-gallery-counter" style="font-size:12px;color:rgba(255,255,255,0.7);font-weight:600;">Snapshot 1 of 1</div>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          <div id="doorbell-gallery-video-btn"
               style="display:none;background:rgba(198,113,57,0.9);padding:8px 16px;border-radius:9999px;cursor:pointer;font-weight:700;font-size:13px;color:#FFFFFF;border:1px solid rgba(255,255,255,0.28);align-items:center;gap:6px;transition:background .2s;">
            <span>▶ Play 30s Clip</span>
          </div>
          <div id="doorbell-gallery-close"
               style="background:rgba(255,255,255,0.15);padding:8px 18px;border-radius:9999px;cursor:pointer;font-weight:700;font-size:13px;color:#FFFFFF;border:1px solid rgba(255,255,255,0.25);display:flex;align-items:center;gap:6px;transition:background .2s;">
            <span>Close</span>
            <span style="font-size:16px;line-height:1;">✕</span>
          </div>
        </div>
      </div>

      <!-- Main Stage with Arrows and Image / Video -->
      <div style="position:relative;width:100%;max-width:1100px;flex:1;display:flex;align-items:center;justify-content:center;margin:12px 0;overflow:hidden;">
        <!-- Prev Button -->
        <div id="doorbell-gallery-prev"
             style="position:absolute;left:8px;z-index:10;width:48px;height:48px;border-radius:50%;background:rgba(255,255,255,0.18);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,0.25);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:transform .15s, background .15s;">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </div>

        <!-- Central Image / Video View -->
        <div id="doorbell-gallery-img-wrap"
             style="position:relative;max-width:100%;max-height:72vh;display:flex;align-items:center;justify-content:center;border-radius:20px;overflow:hidden;box-shadow:0 24px 64px rgba(0,0,0,0.85);border:2px solid rgba(255,255,255,0.18);">
          <img id="doorbell-gallery-img"
               src=""
               alt="Visitor Snapshot"
               style="max-width:100%;max-height:72vh;object-fit:contain;display:block;transition:opacity .2s ease-in-out;" />
          <video id="doorbell-gallery-video"
                 controls
                 playsinline
                 style="display:none;max-width:100%;max-height:72vh;background:#000;"></video>
        </div>

        <!-- Next Button -->
        <div id="doorbell-gallery-next"
             style="position:absolute;right:8px;z-index:10;width:48px;height:48px;border-radius:50%;background:rgba(255,255,255,0.18);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,0.25);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:transform .15s, background .15s;">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </div>
      </div>

      <!-- Bottom Info & Strip Bar -->
      <div style="display:flex;flex-direction:column;align-items:center;gap:10px;width:100%;max-width:1100px;z-index:2;">
        <div style="display:flex;align-items:center;justify-content:space-between;width:100%;flex-wrap:wrap;gap:8px;">
          <div id="doorbell-gallery-caption" style="font-weight:700;font-size:14px;color:#F8FAFC;">
            Visitor on 13 Nov 2026 · 10:57 PM
          </div>
          <div style="font-family:monospace;font-size:11px;color:rgba(255,255,255,0.6);background:rgba(255,255,255,0.1);padding:4px 10px;border-radius:8px;">
            smb://nas/photo/Doorbell
          </div>
        </div>

        <!-- Thumbnail Strip -->
        <div id="doorbell-gallery-strip"
             style="display:flex;gap:8px;max-width:100%;overflow-x:auto;padding:4px 0;scrollbar-width:none;-webkit-overflow-scrolling:touch;">
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    // Event Bindings
    modal.querySelector('#doorbell-gallery-close').onclick = (e) => {
      e.stopPropagation();
      window.doorbellGallery.close();
    };

    modal.querySelector('#doorbell-gallery-video-btn').onclick = (e) => {
      e.stopPropagation();
      window.doorbellGallery.toggleVideo();
    };

    modal.onclick = (e) => {
      if (e.target === modal || e.target.id === 'doorbell-gallery-img-wrap') {
        window.doorbellGallery.close();
      }
    };

    modal.querySelector('#doorbell-gallery-prev').onclick = (e) => {
      e.stopPropagation();
      window.doorbellGallery.prev();
    };

    modal.querySelector('#doorbell-gallery-next').onclick = (e) => {
      e.stopPropagation();
      window.doorbellGallery.next();
    };

    // Keyboard navigation
    window.addEventListener('keydown', (e) => {
      if (!overlayEl || overlayEl.style.display !== 'flex') return;
      if (e.key === 'ArrowLeft') window.doorbellGallery.prev();
      if (e.key === 'ArrowRight') window.doorbellGallery.next();
      if (e.key === 'Escape') window.doorbellGallery.close();
    });

    // Touch Swipe gestures
    modal.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }
    }, { passive: true });

    modal.addEventListener('touchend', (e) => {
      if (e.changedTouches.length === 1) {
        const deltaX = e.changedTouches[0].clientX - touchStartX;
        const deltaY = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(deltaX) > 50 && Math.abs(deltaX) > Math.abs(deltaY)) {
          if (deltaX > 0) window.doorbellGallery.prev();
          else window.doorbellGallery.next();
        } else if (deltaY > 80 && Math.abs(deltaY) > Math.abs(deltaX)) {
          window.doorbellGallery.close();
        }
      }
    }, { passive: true });

    overlayEl = modal;
    return modal;
  }

  function renderCurrent() {
    if (!overlayEl || galleryData.length === 0) return;

    if (currentIndex < 0) currentIndex = 0;
    if (currentIndex >= galleryData.length) currentIndex = galleryData.length - 1;

    const snap = galleryData[currentIndex];
    const imgEl = overlayEl.querySelector('#doorbell-gallery-img');
    const vidEl = overlayEl.querySelector('#doorbell-gallery-video');
    const vidBtn = overlayEl.querySelector('#doorbell-gallery-video-btn');
    const counterEl = overlayEl.querySelector('#doorbell-gallery-counter');
    const captionEl = overlayEl.querySelector('#doorbell-gallery-caption');
    const prevBtn = overlayEl.querySelector('#doorbell-gallery-prev');
    const nextBtn = overlayEl.querySelector('#doorbell-gallery-next');
    const stripEl = overlayEl.querySelector('#doorbell-gallery-strip');

    // Reset video when changing slides
    if (vidEl) {
      vidEl.pause();
      vidEl.removeAttribute('src');
      vidEl.style.display = 'none';
    }
    imgEl.style.display = 'block';

    if (vidBtn) {
      if (snap.video_url) {
        vidBtn.style.display = 'flex';
        vidBtn.innerHTML = '<span>▶ Play Clip</span>';
      } else {
        vidBtn.style.display = 'none';
      }
    }

    // Fade out briefly
    imgEl.style.opacity = '0.3';
    setTimeout(() => {
      imgEl.src = snap.url;
      imgEl.onload = () => { imgEl.style.opacity = '1'; };
    }, 50);

    counterEl.textContent = `Snapshot ${currentIndex + 1} of ${galleryData.length}`;
    const dateStr = snap.display_date || '';
    const timeStr = snap.display_time || '';
    captionEl.textContent = `Visitor Snapshot · ${dateStr}${timeStr ? ' at ' + timeStr : ''}${snap.video_url ? ' · Video Clip Available' : ''}`;

    // Arrows visibility
    prevBtn.style.opacity = currentIndex > 0 ? '1' : '0.3';
    prevBtn.style.pointerEvents = currentIndex > 0 ? 'auto' : 'none';
    nextBtn.style.opacity = currentIndex < galleryData.length - 1 ? '1' : '0.3';
    nextBtn.style.pointerEvents = currentIndex < galleryData.length - 1 ? 'auto' : 'none';

    // Render Thumbnail Strip
    if (galleryData.length > 1) {
      stripEl.style.display = 'flex';
      stripEl.innerHTML = galleryData.map((item, idx) => `
        <div onclick="window.doorbellGallery.goTo(${idx})"
             style="position:relative;cursor:pointer;border-radius:8px;overflow:hidden;border:${idx === currentIndex ? '2px solid #FFFFFF' : '2px solid transparent'};opacity:${idx === currentIndex ? '1' : '0.6'};transition:all .15s;flex-shrink:0;width:56px;height:36px;background:#000;">
          <img src="${item.url}" style="width:100%;height:100%;object-fit:cover;display:block;" />
          ${item.video_url ? '<span style="position:absolute;bottom:2px;right:2px;background:rgba(198,113,57,0.92);color:#fff;font-size:8px;font-weight:800;padding:1px 3px;border-radius:3px;line-height:1;">▶</span>' : ''}
        </div>
      `).join('');
    } else {
      stripEl.style.display = 'none';
    }
  }

  window.doorbellGallery = {
    async open(target) {
      createOverlay();
      await loadManifest();

      if (typeof target === 'number') {
        currentIndex = target;
      } else if (typeof target === 'string') {
        const found = galleryData.findIndex(s => s.url === target || s.url.includes(target) || (target.includes(s.filename || '---')));
        currentIndex = found >= 0 ? found : 0;
      } else {
        currentIndex = 0;
      }

      renderCurrent();
      overlayEl.style.display = 'flex';
    },

    toggleVideo() {
      if (!overlayEl || galleryData.length === 0) return;
      const snap = galleryData[currentIndex];
      if (!snap || !snap.video_url) return;
      const imgEl = overlayEl.querySelector('#doorbell-gallery-img');
      const vidEl = overlayEl.querySelector('#doorbell-gallery-video');
      const vidBtn = overlayEl.querySelector('#doorbell-gallery-video-btn');
      if (vidEl.style.display === 'none') {
        imgEl.style.display = 'none';
        vidEl.src = snap.video_url;
        vidEl.style.display = 'block';
        vidEl.play().catch(() => {});
        vidBtn.innerHTML = '<span>📷 Show Snapshot</span>';
      } else {
        vidEl.pause();
        vidEl.style.display = 'none';
        imgEl.style.display = 'block';
        vidBtn.innerHTML = '<span>▶ Play Clip</span>';
      }
    },

    next() {
      if (currentIndex < galleryData.length - 1) {
        currentIndex++;
        renderCurrent();
      }
    },

    prev() {
      if (currentIndex > 0) {
        currentIndex--;
        renderCurrent();
      }
    },

    goTo(idx) {
      currentIndex = idx;
      renderCurrent();
    },

    close() {
      if (overlayEl) {
        const vidEl = overlayEl.querySelector('#doorbell-gallery-video');
        if (vidEl) {
          vidEl.pause();
          vidEl.removeAttribute('src');
        }
        overlayEl.style.display = 'none';
      }
    }
  };

  // Backwards compatibility for inline calls
  window.openDoorbellLightbox = function (url, caption) {
    window.doorbellGallery.open(url);
  };

  // Global event delegation for clicks & taps on any trigger element (Shadow DOM safe)
  document.addEventListener('click', (e) => {
    const path = typeof e.composedPath === 'function' ? e.composedPath() : [e.target];
    const trigger = path.find(
      (el) => el && el.nodeType === 1 && el.matches && el.matches('[data-doorbell-index], [data-doorbell-url], .doorbell-snapshot-trigger')
    );
    if (trigger) {
      e.stopPropagation();
      e.preventDefault();
      const idx = trigger.getAttribute('data-doorbell-index');
      const url = trigger.getAttribute('data-doorbell-url');
      if (idx !== null) {
        window.doorbellGallery.open(parseInt(idx, 10));
      } else if (url) {
        window.doorbellGallery.open(url);
      } else {
        window.doorbellGallery.open(0);
      }
    }
  }, true);

  console.info('[DoorbellGallery] Loaded successfully (v1.2.0)');
})();
