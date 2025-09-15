
// quick-settings.js — anchored popover near the round "Настройки" button
(function(){
  'use strict';
  const $ = (s,r=document)=>r.querySelector(s);
  const btn = $("#settingsBtn");
  if(!btn) return;

  let pop = null;
  function build(){
    pop = document.createElement("div");
    pop.id = "quickSettings";
    pop.className = "quick-settings anim-pop";
    pop.innerHTML = `
      <div class="qs-row">
        <span class="qs-label">Тема</span>
        <button id="themeToggle" class="qs-toggle" aria-pressed="false" title="Светлая / Тёмная">
          <span id="qsThemeIcon" class="qs-icon" aria-hidden="true">🌙</span>
        </button>
      </div>
      <div class="qs-row">
        <label class="qs-label" for="qsPhrase">Язык предложений</label>
        <select id="qsPhrase" class="qs-select">
          <option value="en">English</option>
          <option value="ru">Русский</option>
          <option value="uk">Українська</option>
        </select>
      </div>
      <div class="qs-row">
        <label class="qs-label" for="qsTrans">Язык перевода</label>
        <select id="qsTrans" class="qs-select">
          <option value="ru">Русский</option>
          <option value="en">English</option>
          <option value="uk">Українська</option>
        </select>
      </div>
    `;
try{updateIllustrationByText(`
      <div class="qs-row">
        <span class="qs-label">Тема</span>
        <button id="themeToggle" class="qs-toggle" aria-pressed="false" title="Светлая / Тёмная">
          <span id="qsThemeIcon" class="qs-icon" aria-hidden="true">🌙</span>
        </button>
      </div>
      <div class="qs-row">
        <label class="qs-label" for="qsPhrase">Язык предложений</label>
        <select id="qsPhrase" class="qs-select">
          <option value="en">English</option>
          <option value="ru">Русский</option>
          <option value="uk">Українська</option>
        </select>
      </div>
      <div class="qs-row">
        <label class="qs-label" for="qsTrans">Язык перевода</label>
        <select id="qsTrans" class="qs-select">
          <option value="ru">Русский</option>
          <option value="en">English</option>
          <option value="uk">Українська</option>
        </select>
      </div>
    `);}catch(e){}
    document.body.appendChild(pop);

    // Init prefs
    const prefs = JSON.parse(localStorage.getItem("onmind:prefs")||"{}");
    $("#qsPhrase").value = prefs.phraseLang || "en";
    $("#qsTrans").value  = prefs.translationLang || "ru";

    // Init theme
    let theme = localStorage.getItem("onmind:theme") || "dark";
    applyTheme(theme); // applies class + stores
    reflectTheme(theme); // sets icon & aria

    // Handlers
    $("#qsPhrase").addEventListener("change", function(){
      const data = JSON.parse(localStorage.getItem("onmind:prefs")||"{}");
      data.phraseLang = this.value;
      localStorage.setItem("onmind:prefs", JSON.stringify(data));
      window.dispatchEvent(new CustomEvent("onmind:settings-change", { detail: data }));
    });
    $("#qsTrans").addEventListener("change", function(){
      const data = JSON.parse(localStorage.getItem("onmind:prefs")||"{}");
      data.translationLang = this.value;
      localStorage.setItem("onmind:prefs", JSON.stringify(data));
      window.dispatchEvent(new CustomEvent("onmind:settings-change", { detail: data }));
    });
    $("#themeToggle").addEventListener("click", function(e){ e.stopPropagation();
      const isLight = document.body.classList.contains("theme-light");
      const next = isLight ? "dark" : "light";
      const icon = document.getElementById("qsThemeIcon");
      const ripple = createThemeRipple(icon, next);
      // Slight delay so ripple starts from the icon, then switch theme (smooth colors via theme-anim)
      setTimeout(()=> { applyTheme(next); reflectTheme(next); }, ripple ? 180 : 0);
    });

    // Close on outside / Esc
    document.addEventListener("click", (e)=>{
      if(!pop) return;
      if (e.target === btn || pop.contains(e.target)) return;
      hide();
    });
    document.addEventListener("keydown", (e)=>{
      if(e.key==="Escape") hide();
    });
  }

  function createThemeRipple(fromEl, toMode){
    try {
      const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced || !fromEl) return null;
      const r = fromEl.getBoundingClientRect();
      const cx = Math.round(window.scrollX + r.left + r.width/2);
      const cy = Math.round(window.scrollY + r.top  + r.height/2);
      const layer = document.createElement('div');
      layer.className = 'theme-ripple';
      layer.style.setProperty('--cx', cx + 'px');
      layer.style.setProperty('--cy', cy + 'px');
      // Choose a background that matches the *target* theme
      if (toMode === 'light') {
        layer.style.setProperty('--ripple-bg', 'linear-gradient(120deg, #f6f7fb, #e9ecf5)');
      } else {
        layer.style.setProperty('--ripple-bg', 'rgba(12,14,22,0.96)');
      }
      document.body.appendChild(layer);
      // trigger layout, then animate
      layer.getBoundingClientRect();
      layer.classList.add('show');
      // auto-remove later
      setTimeout(()=> layer.remove(), 640);
      return layer;
    } catch(_) { return null; }
  }

  function applyTheme(mode){
    try {
      const root = document.body;
      root.classList.add('theme-anim');
      root.classList.toggle("theme-light", mode==="light");
      setTimeout(()=> root.classList.remove('theme-anim'), 280);
      localStorage.setItem("onmind:theme", mode);
      window.dispatchEvent(new CustomEvent("onmind:theme-change", { detail: { theme: mode } }));
    } catch(_){}
  }

  function reflectTheme(mode){
    const icon = document.getElementById("qsThemeIcon");
    const toggle = document.getElementById("themeToggle");
    if(!icon || !toggle) return;
    // If dark -> show moon; if light -> show sun
    icon.textContent = (mode === "light") ? "☀️" : "🌙";
try{updateIllustrationByText((mode === "light") ? "☀️" : "🌙");}catch(e){}
    // tiny swap animation
    try { icon.classList.remove('swap'); void icon.offsetWidth; icon.classList.add('swap'); } catch(_){ }
    toggle.setAttribute("aria-pressed", mode === "light" ? "true" : "false");
    toggle.setAttribute("aria-label", mode === "light" ? "Светлая тема" : "Тёмная тема");
    toggle.setAttribute("title", mode === "light" ? "Светлая тема" : "Тёмная тема");
  }

  function show(){
    if(!pop) build();
    position();
    pop.classList.add("show");
    btn.setAttribute("aria-expanded","true");
  }
  function hide(){
    if(!pop) return;
    pop.classList.remove("show");
    btn.setAttribute("aria-expanded","false");
  }
  
  function position(){
    if(!pop || !btn) return;
    const r = btn.getBoundingClientRect();
    const pad = 8;
    const vw = Math.max(document.documentElement.clientWidth, window.innerWidth||0);
    const vh = Math.max(document.documentElement.clientHeight, window.innerHeight||0);
    // default: to the right, vertically aligned with button center
    let top  = Math.round(window.scrollY + r.top + r.height/2 - pop.offsetHeight/2);
    let left = Math.round(window.scrollX + r.right + pad);

    // If off the right edge -> place to the left
    if (left + pop.offsetWidth > window.scrollX + vw - pad) {
      left = Math.round(window.scrollX + r.left - pad - pop.offsetWidth);
    }
    // If still off screen (very narrow), place below button and center
    if (left < window.scrollX + pad) {
      left = Math.round(window.scrollX + r.left + r.width/2 - pop.offsetWidth/2);
      top  = Math.round(window.scrollY + r.bottom + pad);
    }
    // Clamp vertical within viewport
    const minTop = Math.round(window.scrollY + pad);
    const maxTop = Math.round(window.scrollY + vh - pad - pop.offsetHeight);
    top = Math.max(minTop, Math.min(maxTop, top));

    pop.style.top  = top + "px";
    pop.style.left = left + "px";
  }


  btn.addEventListener("click", function(e){
    e.stopPropagation();
    if(pop && pop.classList.contains("show")) hide(); else show();
  });
  window.addEventListener("resize", ()=> pop && position());
  window.addEventListener("orientationchange", ()=> pop && position());
})();
