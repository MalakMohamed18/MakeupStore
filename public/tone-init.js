/* بيقرا درجة البشرة المحفوظة قبل أول رسم للصفحة، عشان مفيش وميض */
(function () {
  try {
    var t = localStorage.getItem('kahl:tone');
    if (t && /^(laban|qishda|asali|nuhasi|qamari|smera)$/.test(t)) {
      document.documentElement.setAttribute('data-tone', t);
    }
  } catch (e) {
    /* المتصفح مانع التخزين */
  }
})();
