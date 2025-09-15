
// theme-boot.js — apply saved theme ASAP
(function(){
  try {
    const mode = localStorage.getItem("onmind:theme");
    if(mode === "light") document.body.classList.add("theme-light");
  } catch(_){}
})();
