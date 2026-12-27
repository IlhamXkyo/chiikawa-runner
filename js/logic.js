(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.ChiikawaLogic = api;
  }
})(typeof window !== 'undefined' ? window : globalThis, function () {
  function computeDtScale(deltaMs) {
    const clampedMs = Math.min(Math.max(Number(deltaMs) || 16.67, 1), 50);
    return clampedMs / 16.67;
  }

  function computeFinalScore(score) {
    return Math.max(0, Math.floor(Number.isFinite(score) ? score : 0));
  }

  function rectsIntersect(r1, r2) {
    return !(
      r2.x > r1.x + r1.width ||
      r2.x + r2.width < r1.x ||
      r2.y > r1.y + r1.height ||
      r2.y + r2.height < r1.y
    );
  }

  return { computeDtScale, computeFinalScore, rectsIntersect };
});
