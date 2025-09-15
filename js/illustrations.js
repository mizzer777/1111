
(function(){
  // Map phrases -> image filenames
  const map = [
    {re: /\bwater bottle\b/i, img: 'images/water bottle.png'},
    {re: /\b(a\s+)?glass of water\b/i, img: 'images/a glass of water.png'},
    {re: /\bstill water\b/i, img: 'images/water.png'},
    {re: /\bwater\b/i, img: 'images/water.png'},
  ];

  function ensureContainer() {
    // prefer inside #main if present
    var main = document.getElementById('main');
    var wrap = document.getElementById('illustration');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'illustration';
      wrap.className = 'illustration';
      // If #main exists, append inside it; else add to body top
      if (main) main.appendChild(wrap);
      else document.body.insertBefore(wrap, document.body.firstChild);
    } else if (main && wrap.parentNode !== main) {
      // move into #main to be "под словами"
      main.appendChild(wrap);
    }
    var img = document.getElementById('illustration-img');
    if (!img) {
      img = document.createElement('img');
      img.id = 'illustration-img';
      img.alt = '';
      wrap.appendChild(img);
    }
    return img;
  }

  function chooseImage(plainText) {
    if (!plainText) return null;
    for (var i=0;i<map.length;i++) {
      if (map[i].re.test(plainText)) return map[i].img;
    }
    return null;
  }

  // Public API: will be called from app.js
  window.updateIllustrationByText = function(html){
    try {
      var tmp = document.createElement('div');
      tmp.innerHTML = html || '';
      var text = (tmp.textContent || tmp.innerText || '').trim();
      var imgPath = chooseImage(text);
      var img = ensureContainer();
      if (imgPath) {
        if (img.getAttribute('src') !== imgPath) img.setAttribute('src', imgPath);
        img.removeAttribute('hidden');
      } else {
        img.setAttribute('hidden', 'hidden');
      }
    } catch(e) {
      // fail silently
      console && console.debug && console.debug('illustration error', e);
    }
  };

  // As a fallback, observe #main for text changes and re-evaluate
  var mo;
  window.addEventListener('DOMContentLoaded', function(){
    try {
      var main = document.getElementById('main');
      if (!main || typeof MutationObserver === 'undefined') return;
      mo = new MutationObserver(function(){
        try {
          var text = main.textContent || '';
          updateIllustrationByText(text);
        } catch(_){}
      });
      mo.observe(main, {childList:true, subtree:true, characterData:true});
    } catch(_){}
  });
})();
