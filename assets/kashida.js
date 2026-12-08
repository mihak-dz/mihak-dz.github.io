// Kashida (tatweel) for display headings: stretches one connecting letter per long word.
// Applies to <h1> and any [data-kashida]. Original text is kept in aria-label.
(function () {
  const NO_JOIN_NEXT = 'ادذرزوةىءأإؤآ';           // letters that do not connect to the next one
  const CAN_STRETCH = 'بتثجحخسشصضطظعغفقكلمنهي';   // letters that take a tatweel after them
  function stretchWord(w, n) {
    if (w.length < 4 || /[ـ]/.test(w)) return w;
    // pick the stretchable position nearest the middle, never the last letter
    let best = -1, mid = (w.length - 1) / 2;
    for (let i = 1; i < w.length - 1; i++) {
      if (CAN_STRETCH.includes(w[i]) && !NO_JOIN_NEXT.includes(w[i]) && /[ء-ي]/.test(w[i + 1]) && !'ًٌٍَُِّْ'.includes(w[i + 1])) {
        if (best < 0 || Math.abs(i - mid) < Math.abs(best - mid)) best = i;
      }
    }
    return best < 0 ? w : w.slice(0, best + 1) + 'ـ'.repeat(n) + w.slice(best + 1);
  }
  window.Kashida = {
    apply(el, n = 1) {
      if (el.dataset.kashidaDone) return;
      const text = el.textContent;
      el.setAttribute('aria-label', text.trim());
      el.dataset.kashidaDone = '1';
      const walk = (node) => {
        if (node.nodeType === 3) node.nodeValue = node.nodeValue.split(/(\s+)/).map(p => stretchWord(p, n)).join('');
        else node.childNodes.forEach(walk);
      };
      walk(el);
    },
    all(root = document) { root.querySelectorAll('h1,[data-kashida]').forEach(e => this.apply(e)); },
  };
  document.addEventListener('DOMContentLoaded', () => window.Kashida.all());
})();
