const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const safeColor = (c, fallback) => (/^#[0-9a-fA-F]{3,8}$/.test(String(c || '').trim()) ? String(c).trim() : fallback);

function recipeScene(id) {
  switch (id) {
    case 'saas-dashboard-linear':
      return `
        <div class="pv-stage pv-saas">
          <div class="pv-saas-side">
            <span class="pv-dot"></span>
            <i class="pv-bar pv-d1"></i>
            <i class="pv-bar short pv-d2"></i>
            <i class="pv-bar pv-d3"></i>
            <i class="pv-bar short pv-d4"></i>
          </div>
          <div class="pv-saas-main">
            <div class="pv-saas-top">
              <div class="pv-kpi pv-d2"><span>MRR</span><b>$48.2k</b></div>
              <div class="pv-kpi pv-d3"><span>P95</span><b>42ms</b></div>
              <div class="pv-kpi accent pv-d4"><span>SLA</span><b>99.98%</b></div>
            </div>
            <div class="pv-saas-chart">
              <svg viewBox="0 0 180 54" aria-hidden="true">
                <defs>
                  <linearGradient id="pv-saas-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#818cf8" stop-opacity="0.38"/>
                    <stop offset="100%" stop-color="#818cf8" stop-opacity="0"/>
                  </linearGradient>
                </defs>
                <path class="pv-area" d="M4,46 L34,36 L66,40 L98,22 L134,26 L176,8 L176,52 L4,52 Z" fill="url(#pv-saas-grad)"/>
                <path class="pv-draw" d="M4,46 L34,36 L66,40 L98,22 L134,26 L176,8" fill="none" stroke="#818cf8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <circle class="pv-pulse-dot" cx="176" cy="8" r="3" fill="#c0f47d"/>
              </svg>
            </div>
          </div>
        </div>`;

    case 'ai-agent-workspace':
      return `
        <div class="pv-stage pv-agent">
          <div class="pv-msg user pv-d1">幫我分析這批架構圖並修正元件</div>
          <div class="pv-tool-pill pv-d3">
            <span class="pv-spin-dot"></span>
            <code>search_library("agent-ui")</code>
            <span class="pv-ok">✓</span>
          </div>
          <div class="pv-msg bot pv-d5">
            <i class="pv-stream pv-w92 pv-d6"></i>
            <i class="pv-stream pv-w74 pv-d7"></i>
            <i class="pv-stream accent pv-w52 pv-d8"></i>
          </div>
          <div class="pv-composer pv-d2"><span>Ask Fullend Agent…</span><b>⌘K</b></div>
        </div>`;

    case 'apple-minimal-landing':
      return `
        <div class="pv-stage pv-apple">
          <div class="pv-apple-hero">
            <span class="pv-apple-eyebrow pv-d1">DESIGNED FOR CLARITY</span>
            <strong class="pv-d2">Craft without noise.</strong>
          </div>
          <div class="pv-apple-cards">
            <div class="pv-mini-card pv-d3">
              <span class="pv-mini-badge"></span>
              <i></i><i class="s"></i>
            </div>
            <div class="pv-mini-card elevated pv-d4">
              <span class="pv-mini-badge warm"></span>
              <i></i><i class="s"></i>
            </div>
          </div>
        </div>`;

    case 'shader-creative-landing':
      return `
        <div class="pv-stage pv-shader">
          <div class="pv-orb o1"></div>
          <div class="pv-orb o2"></div>
          <div class="pv-orb o3"></div>
          <div class="pv-shader-copy">
            <span class="pv-d1">WEBGL · WEBGPU</span>
            <strong class="pv-d2">Fluid Light</strong>
            <b class="pv-shimmer-cta pv-d4">Launch Demo →</b>
          </div>
        </div>`;

    case 'data-analytics-console':
      return `
        <div class="pv-stage pv-analytics">
          <div class="pv-an-bars">
            <span class="pv-h42 pv-d1"></span>
            <span class="pv-h68 pv-d2"></span>
            <span class="pv-h54 pv-d3"></span>
            <span class="pv-h88 pv-d4 hi"></span>
            <span class="pv-h72 pv-d5"></span>
            <span class="pv-h95 pv-d6 hi"></span>
            <span class="pv-h64 pv-d7"></span>
          </div>
          <div class="pv-an-rows">
            <div class="pv-d3"><b>Q4 Conversion</b><span>+18.4%</span></div>
            <div class="pv-d4"><b>Active Cohorts</b><span>12,480</span></div>
          </div>
        </div>`;

    case 'interactive-3d-showcase':
      return `
        <div class="pv-stage pv-3d">
          <div class="pv-iso-stack">
            <div class="pv-iso-layer top"></div>
            <div class="pv-iso-layer mid"></div>
            <div class="pv-iso-layer bot"></div>
          </div>
          <div class="pv-timeline">
            <span>00:00</span>
            <div class="pv-track"><i class="pv-head"></i></div>
            <span>00:12</span>
          </div>
        </div>`;

    case 'editorial-brand-site':
      return `
        <div class="pv-stage pv-editorial">
          <div class="pv-ed-head pv-d1">
            <span>ISSUE 09</span>
            <strong>The Craft of Typography</strong>
          </div>
          <div class="pv-ed-cols">
            <div class="pv-ed-photo pv-d3"></div>
            <div class="pv-ed-text pv-d4">
              <i></i><i></i><i class="s"></i><i></i><i class="s"></i>
            </div>
          </div>
        </div>`;

    case 'canvas-whiteboard-tool':
      return `
        <div class="pv-stage pv-canvas">
          <svg class="pv-canvas-svg" viewBox="0 0 240 112" aria-hidden="true">
            <path class="pv-draw" d="M68,36 C102,36 100,72 134,72" fill="none" stroke="#c0f47d" stroke-width="1.6"/>
            <path class="pv-draw" d="M188,72 C202,72 204,34 186,34" fill="none" stroke="#64748b" stroke-width="1.4" stroke-dasharray="3 3"/>
          </svg>
          <div class="pv-node n1 pv-d1">Prompt</div>
          <div class="pv-node n2 pv-d3">Canvas</div>
          <div class="pv-node n3 pv-d4">Export</div>
          <div class="pv-cursor" aria-hidden="true">▲</div>
        </div>`;

    case 'programmatic-product-video':
      return `
        <div class="pv-stage pv-video">
          <div class="pv-vid-frame">
            <span class="pv-vid-badge">60 FPS</span>
            <strong>Ship Faster.</strong>
          </div>
          <div class="pv-vid-tracks">
            <div class="pv-clip c1"></div>
            <div class="pv-clip c2"></div>
            <div class="pv-clip c3"></div>
            <i class="pv-playhead"></i>
          </div>
        </div>`;

    case 'presentation-visual-kit':
      return `
        <div class="pv-stage pv-slides">
          <div class="pv-slide-deck pv-d1">
            <div class="pv-slide-mark"></div>
            <strong>Q4 Design System</strong>
            <div class="pv-slide-swatches">
              <i class="pv-sw-1"></i>
              <i class="pv-sw-2"></i>
              <i class="pv-sw-3"></i>
              <i class="pv-sw-4"></i>
            </div>
          </div>
        </div>`;

    case 'architecture-editorial-diagrams':
      return `
        <div class="pv-stage pv-arch">
          <svg viewBox="0 0 240 112" aria-hidden="true">
            <rect class="pv-arch-box pv-d1" x="14" y="38" width="54" height="32" rx="4"/>
            <rect class="pv-arch-box accent pv-d3" x="93" y="38" width="54" height="32" rx="4"/>
            <rect class="pv-arch-box pv-d4" x="172" y="18" width="54" height="26" rx="4"/>
            <rect class="pv-arch-box pv-d5" x="172" y="64" width="54" height="26" rx="4"/>
            <path class="pv-draw" d="M68,54 L93,54 M147,54 L160,54 L160,31 L172,31 M160,54 L160,77 L172,77" fill="none" stroke="#94a3b8" stroke-width="1.3"/>
            <circle class="pv-packet" r="2.6" fill="#c0f47d">
              <animateMotion dur="2.2s" repeatCount="indefinite" path="M68,54 L160,54 L160,31 L172,31"/>
            </circle>
            <text x="41" y="57" text-anchor="middle">Client</text>
            <text x="120" y="57" text-anchor="middle">MCP</text>
            <text x="199" y="34" text-anchor="middle">Index</text>
            <text x="199" y="80" text-anchor="middle">Repos</text>
          </svg>
        </div>`;

    case 'cinematic-scroll-story':
      return `
        <div class="pv-stage pv-cinema">
          <div class="pv-cinema-ring r1"></div>
          <div class="pv-cinema-ring r2"></div>
          <div class="pv-cinema-ring r3"></div>
          <div class="pv-cinema-copy">
            <span class="pv-cinema-kicker pv-d1">CHAPTER 01 · SCROLL SCRUB</span>
            <div class="pv-blur-line">
              <b class="pv-word pv-d1">Every</b>
              <b class="pv-word pv-d2">scroll</b>
              <b class="pv-word pv-d3">flies</b>
              <b class="pv-word acc pv-d4">deeper.</b>
            </div>
            <p class="pv-cinema-sub pv-d5">Blur-reveal headlines · Seamless camera dive</p>
          </div>
          <div class="pv-cinema-rail">
            <span>01 INTRO</span>
            <div class="pv-track"><i class="pv-head"></i></div>
            <span>03 REVEAL</span>
          </div>
        </div>`;

    case 'liquid-glass-lookbook':
      return `
        <div class="pv-stage pv-glass">
          <div class="pv-glass-bg"></div>
          <div class="pv-depth-deck">
            <div class="pv-depth-card c-left pv-d1"><span>01</span><b>Editorial</b></div>
            <div class="pv-depth-card c-mid pv-d2"><span>02</span><b>Refraction</b><i></i></div>
            <div class="pv-depth-card c-right pv-d3"><span>03</span><b>Holo Foil</b></div>
          </div>
          <div class="pv-liquid-lens" aria-hidden="true"></div>
        </div>`;

    case 'floating-island-saas-hero':
      return `
        <div class="pv-stage pv-island">
          <div class="pv-orb o1"></div>
          <div class="pv-orb o2"></div>
          <div class="pv-is-head pv-d1">
            <span>FLOATING ISLAND HERO</span>
            <strong>Software at cinema speed.</strong>
          </div>
          <div class="pv-is-cluster">
            <div class="pv-is-card left pv-d2">
              <small>Latency</small>
              <b>14ms</b>
            </div>
            <div class="pv-is-card center pv-d3">
              <div class="pv-is-bar"><i></i><i></i><i></i></div>
              <svg viewBox="0 0 110 34" aria-hidden="true">
                <path class="pv-draw" d="M4,28 C26,26 34,12 56,16 C76,20 84,6 106,5" fill="none" stroke="#c0f47d" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="pv-is-card right pv-d4">
              <span class="pv-spin-dot"></span>
              <small>Synced</small>
            </div>
          </div>
        </div>`;

    default:
      return `<div class="pv-stage pv-apple"><div class="pv-apple-hero"><strong>${esc(id)}</strong></div></div>`;
  }
}

function renderRecipePopover(r) {
  const layers = r.layers || {};
  const counts = [
    layers.skills?.length ? `Skills ${layers.skills.length}` : '',
    layers.ui?.length ? `UI ${layers.ui.length}` : '',
    layers.motion?.length ? `Motion ${layers.motion.length}` : '',
    layers.mediaOrExtras?.length ? `視覺/工具 ${layers.mediaOrExtras.length}` : ''
  ].filter(Boolean);
  const highlights = (r.projectIds || []).slice(0, 8);
  return {
    html: `
      <div class="pv-stage-wrap">
        <span class="pv-live-pill">LIVE PREVIEW</span>
        ${recipeScene(r.id)}
      </div>
      <div class="pv-body">
        <div class="pv-head">
          <strong>${esc(r.name)}</strong>
          <span>${esc(r.designStyles?.[0] || '預設風格')}</span>
        </div>
        <div class="pv-layers">${counts.map(c => `<i>${esc(c)}</i>`).join('')}</div>
        <div class="pv-tags">${highlights.map(id => `<code>${esc(id)}</code>`).join('')}${r.projectIds.length > 8 ? `<code>+${r.projectIds.length - 8}</code>` : ''}</div>
      </div>`
  };
}

function renderStylePopover(styleObj) {
  const pv = styleObj.preview || {};
  const tokens = {
    canvas: safeColor(pv.canvas, '#101214'),
    surface: safeColor(pv.surface, '#191c1f'),
    ink: safeColor(pv.ink, '#f3f4ef'),
    muted: safeColor(pv.muted, '#8a8f98'),
    accent: safeColor(pv.accent, '#c0f47d'),
    hairline: safeColor(pv.hairline, '#303438'),
    fontCss: pv.fontFamily === 'serif'
      ? 'Georgia,"Times New Roman",serif'
      : pv.fontFamily === 'mono'
        ? 'Consolas,monospace'
        : 'Inter,"Segoe UI",sans-serif'
  };
  const swatches = [
    ['Canvas', tokens.canvas],
    ['Surface', tokens.surface],
    ['Ink', tokens.ink],
    ['Accent', tokens.accent]
  ];
  return {
    html: `
      <div class="pv-stage pv-style-stage">
        <div class="pv-st-nav pv-d1">
          <span class="pv-st-brand"><i></i>${esc(styleObj.id)}</span>
          <b class="pv-st-cta">Start</b>
        </div>
        <div class="pv-st-hero pv-d2">
          <strong>Design System</strong>
          <span>Typography &amp; Surface Tokens</span>
        </div>
        <div class="pv-st-grid">
          <div class="pv-st-card pv-d3"><i></i><b></b></div>
          <div class="pv-st-card pv-d4"><i class="acc"></i><b></b></div>
        </div>
      </div>
      <div class="pv-body">
        <div class="pv-head">
          <strong>${esc(styleObj.id)}</strong>
          <span>${esc(pv.fontFamily || 'sans')} · DESIGN.md</span>
        </div>
        <div class="pv-swatches">${swatches.map(([label, hex], idx) => `<span title="${esc(label)}"><i data-swatch-idx="${idx}"></i>${esc(hex)}</span>`).join('')}</div>
        ${pv.summary ? `<p class="pv-desc">${esc(pv.summary.slice(0, 96))}${pv.summary.length > 96 ? '…' : ''}</p>` : ''}
      </div>`,
    applyTokens(root) {
      const stage = root.querySelector('.pv-style-stage');
      if (stage) {
        stage.style.setProperty('--pv-canvas', tokens.canvas);
        stage.style.setProperty('--pv-surface', tokens.surface);
        stage.style.setProperty('--pv-ink', tokens.ink);
        stage.style.setProperty('--pv-muted', tokens.muted);
        stage.style.setProperty('--pv-accent', tokens.accent);
        stage.style.setProperty('--pv-line', tokens.hairline);
        stage.style.setProperty('--pv-font', tokens.fontCss);
      }
      swatches.forEach(([, hex], idx) => {
        const dot = root.querySelector(`[data-swatch-idx="${idx}"]`);
        if (dot) dot.style.backgroundColor = hex;
      });
    }
  };
}

export function createStarterPreview({ getRecipe, getStyle }) {
  let el = document.getElementById('starter-preview-popover');
  if (!el) {
    el = document.createElement('div');
    el.id = 'starter-preview-popover';
    el.className = 'preview-popover';
    el.setAttribute('role', 'tooltip');
    el.hidden = true;
    document.body.appendChild(el);
  }

  let showTimer = null;
  let hideTimer = null;
  let activeAnchor = null;
  let isVisible = false;

  const position = anchor => {
    const rect = anchor.getBoundingClientRect();
    const pad = 12;
    const gap = 10;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const pw = el.offsetWidth || 388;
    const ph = el.offsetHeight || 312;

    let top = rect.top - ph - gap;
    let placement = 'top';
    if (top < pad) {
      top = rect.bottom + gap;
      placement = 'bottom';
    }
    if (top + ph > vh - pad) {
      top = Math.max(pad, Math.min(vh - ph - pad, rect.top + (rect.height - ph) / 2));
      placement = 'side';
    }

    let left = rect.left + (rect.width - pw) / 2;
    if (placement === 'side') {
      left = rect.right + gap + pw <= vw - pad ? rect.right + gap : rect.left - pw - gap;
    }
    left = Math.max(pad, Math.min(vw - pw - pad, left));

    el.style.left = `${Math.round(left)}px`;
    el.style.top = `${Math.round(top)}px`;
    el.dataset.placement = placement;
  };

  const renderAndShow = (anchor, payload) => {
    activeAnchor = anchor;
    el.innerHTML = payload.html;
    if (payload.applyTokens) payload.applyTokens(el);
    el.hidden = false;
    el.classList.remove('visible');
    position(anchor);
    void el.offsetWidth;
    el.classList.add('visible');
    isVisible = true;
  };

  const scheduleShow = (anchor, kind, id) => {
    if (window.matchMedia('(max-width: 760px)').matches) return;
    clearTimeout(hideTimer);
    clearTimeout(showTimer);
    const build = () => {
      if (kind === 'recipe') {
        const r = getRecipe(id);
        return r ? renderRecipePopover(r) : null;
      }
      const s = getStyle(id);
      return s ? renderStylePopover(s) : null;
    };
    const delay = isVisible ? 20 : 150;
    showTimer = setTimeout(() => {
      const payload = build();
      if (payload) renderAndShow(anchor, payload);
    }, delay);
  };

  const hide = (immediate = false) => {
    clearTimeout(showTimer);
    clearTimeout(hideTimer);
    const doHide = () => {
      el.classList.remove('visible');
      el.hidden = true;
      activeAnchor = null;
      isVisible = false;
    };
    if (immediate) doHide();
    else hideTimer = setTimeout(doHide, 90);
  };

  const bind = (selector, kind, attr) => {
    document.querySelectorAll(selector).forEach(node => {
      if (node.dataset.pvBound) return;
      node.dataset.pvBound = '1';
      const id = node.dataset[attr];
      if (!id) return;
      node.addEventListener('mouseenter', () => scheduleShow(node, kind, id));
      node.addEventListener('mouseleave', () => hide(false));
      node.addEventListener('focus', () => scheduleShow(node, kind, id));
      node.addEventListener('blur', () => hide(true));
    });
  };

  window.addEventListener('scroll', () => { if (isVisible) hide(true); }, { passive: true });
  window.addEventListener('resize', () => { if (isVisible && activeAnchor) position(activeAnchor); }, { passive: true });
  window.addEventListener('keydown', e => { if (e.key === 'Escape' && isVisible) hide(true); });

  return {
    bindRecipes: () => bind('.recipe-card[data-recipe]', 'recipe', 'recipe'),
    bindStyles: () => bind('[data-pick-style]', 'style', 'pickStyle'),
    hide: () => hide(true)
  };
}
