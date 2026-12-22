/* Stigg Part 4 interactions: tab 03 copy, tab 04 live throughput. */
(() => {
  'use strict';
  const copyButton = document.getElementById('tab3-copy-code');
  const code = document.getElementById('tab3-code-content');
  if (copyButton && code && !copyButton.dataset.ready) {
    copyButton.dataset.ready = 'true';
    copyButton.addEventListener('click', async () => {
      const original = 'Copy Code';
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(code.textContent);
        } else {
          const field = document.createElement('textarea');
          field.value = code.textContent;
          field.style.cssText = 'position:fixed;opacity:0;left:-9999px';
          document.body.appendChild(field); field.select();
          const ok = document.execCommand('copy'); field.remove();
          if (!ok) throw new Error('Clipboard unavailable');
        }
        copyButton.textContent = 'Copied!';
        copyButton.classList.add('is-copied');
      } catch (_) {
        copyButton.textContent = 'Copy failed';
      }
      window.setTimeout(() => {
        copyButton.textContent = original;
        copyButton.classList.remove('is-copied');
      }, 1800);
    });
  }

  const counter = document.getElementById('tab4-counter');
  if (counter && !counter.dataset.running) {
    counter.dataset.running = 'true';
    const base = 1042890;
    let current = base, target = base;
    const format = value => Math.round(value).toLocaleString('en-US');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    counter.textContent = format(base);
    window.setInterval(() => {
      target = base + Math.floor(Math.random() * 1801) - 900;
    }, 850);
    const tick = () => {
      current += (target - current) * .16;
      counter.textContent = format(current);
      window.requestAnimationFrame(tick);
    };
    window.requestAnimationFrame(tick);
  }
})();
