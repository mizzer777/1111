
// remove-cycle.js — remove any "Ф1 ▸ Ф2 ▸ Ф3 ▸ Ф4" label anywhere
(function(){
  'use strict';
  const PAT = /Ф1\s*▸\s*Ф2\s*▸\s*Ф3\s*▸\s*Ф4/i;

  function scrub(root=document){
    const walker = document.createTreeWalker(root.body || root, NodeFilter.SHOW_ELEMENT, null);
    const toHide = [];
    while(walker.nextNode()){
      const el = walker.currentNode;
      try {
        const txt = (el.textContent || "").trim();
        if (PAT.test(txt)) toHide.append(el);
      } catch(_) {}
    }
    // fallback for browsers without .append on arrays for push
    if (!Array.isArray(toHide)) return;
    toHide.forEach(el => {
      el.style.display = "none";
      el.setAttribute("data-removed", "cycle-label");
    });
  }

  const obs = new MutationObserver(()=> scrub());
  window.addEventListener("DOMContentLoaded", ()=>{ scrub(); obs.observe(document.body, {subtree:true, childList:true, characterData:true}); });
  setTimeout(scrub, 0);
})();
