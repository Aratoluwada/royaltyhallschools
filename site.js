/* Marks images as loaded so the skeleton placeholder in refine.css stops. */
(function () {
  function done(img) { img.classList.add('is-loaded'); }
  function watch(img) {
    if (img.complete && img.naturalWidth > 0) return done(img);
    img.addEventListener('load', function () { done(img); }, { once: true });
    img.addEventListener('error', function () { done(img); }, { once: true });
  }
  document.querySelectorAll('img').forEach(watch);
})();
