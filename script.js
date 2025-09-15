(function () {
  const text = "Let's go learn english";
  const headline = document.getElementById('headline');
  const startBtn = document.getElementById('startBtn');

  if (headline) {
    const frag = document.createDocumentFragment();
    const baseDelay = 50;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      const span = document.createElement('span');
      span.className = 'char';
      span.textContent = ch === ' ' ? '\u00A0' : ch;
      span.style.animationDelay = (i * baseDelay) + 'ms';
      frag.appendChild(span);
    }
    headline.textContent = '';
    headline.appendChild(frag);
    try { if (window.updateIllustrationByText) window.updateIllustrationByText(text); } catch(_) {}
  }

  if (startBtn) {
    startBtn.addEventListener('click', () => {
      try { if (window.AudioManager && window.AudioManager.abort) window.AudioManager.abort(); } catch(_){}
      window.location.href = 'app.html';
    });
  }
})();



// Bind only TOP back button near "Авто"
(function(){
  var topBack = document.getElementById('prevBtn');
  if (topBack && !topBack.dataset.bound) {
    topBack.dataset.bound = '1';
    topBack.addEventListener('click', function(e){
      e.preventDefault();
      try {
        if (typeof currentStep !== 'undefined' && currentStep > 0 && typeof showStep === 'function') {
          currentStep--; showStep(currentStep); return;
        }
        if (typeof currentStep !== 'undefined' && currentStep > 0 && typeof showBlock === 'function') {
          currentStep--; showBlock(currentStep); return;
        }
        if (typeof currentStep !== 'undefined' && currentStep > 0 && typeof renderStep === 'function') {
          currentStep--; renderStep(currentStep); return;
        }
      } catch(_) {}
      try { window.history.back(); } catch(_) {}
    });
  }
})();
