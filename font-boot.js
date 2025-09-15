// font-boot.js — apply saved font-size & heading scale ASAP
(function(){
  try {
    const fs = parseInt(localStorage.getItem('onmind:fontSize')||'0',10);
    if(fs && fs>=12 && fs<=24) document.documentElement.style.setProperty('--font-size', fs + 'px');
    const hs = parseFloat(localStorage.getItem('onmind:headingScale')||'0');
    if(hs && hs>=0.9 && hs<=1.3) document.documentElement.style.setProperty('--font-heading-scale', String(hs));
  } catch(_){ }
})();
