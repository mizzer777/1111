
// status-header.js — show "Функция N — ... (Этап ...)" inline near "Назад"
(function(){
  'use strict';
  const $ = (s,r=document)=>r.querySelector(s);
  const $$= (s,r=document)=>Array.from(r.querySelectorAll(s));
  const main = document.getElementById("main");
  const outlet = document.getElementById("runStatus");
  if(!main || !outlet) return;
  function extractStatus(){
    const heads = $$("h1,h2,h3,.stage-title,.title", main);
    for (const h of heads){
      const t = (h.textContent||"").trim();
      if (/Функция\s*\d/i.test(t)) return t.replace(/\s+/g,' ');
    }
    const text = (main.textContent||"").replace(/\s+/g,' ').trim();
    const m = text.match(/Функция\s*\d[^.]{0,120}?(\)|$)/i) || text.match(/Функция\s*\d[^.]{0,160}/i);
    if(m) return m[0].trim();
    return "";
  }
  function update(){
    try{
      const t = extractStatus();
      if(t){ outlet.textContent = t;
try{updateIllustrationByText(t);}catch(e){} outlet.style.display = "inline-block"; }
      else { outlet.textContent = "";
try{updateIllustrationByText("");}catch(e){} outlet.style.display = "none"; }
    }catch(_){}
  }
  const obs = new MutationObserver(()=> update());
  obs.observe(main, { childList:true, subtree:true, characterData:true });
  const next = document.getElementById("nextBtn");
  const reset = document.getElementById("resetBtn");
  next && next.addEventListener("click", update);
  reset && reset.addEventListener("click", update);
  Array.from(document.querySelectorAll(".topbar .nav .mini[data-go]")).forEach(b=> b.addEventListener("click", update));
  window.addEventListener("onmind:render", update);
  window.addEventListener("onmind:settings-change", update);
  window.addEventListener("DOMContentLoaded", update);
  setTimeout(update, 0);
})();
