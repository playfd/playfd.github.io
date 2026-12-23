// Old-style JavaScript on purpose, so it runs on older TV browsers.
(function () {
  function isTv() {
    var ua = navigator.userAgent;
    if (/TV|Tizen|Web0S|webOS|BRAVIA|AFT[A-Z]|CrKey|Roku|Viera|PlayStation|Xbox/i.test(ua)) return true;
    if (/Mobi|iPhone|iPad|Android/i.test(ua) || navigator.maxTouchPoints > 1) return false;
    return screen.width >= 900; // a laptop plugged into the TV
  }
  document.getElementById('tv').href = GAME + '/tv';
  document.getElementById('phone').href = GAME + '/';
  location.replace(GAME + (window.FORCE_TV || isTv() ? '/tv' : '/'));
})();
