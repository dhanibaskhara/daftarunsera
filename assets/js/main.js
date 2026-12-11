// QA links have local hrefs so opening a new tab or disabling JS stays in QA.
const qaDialog = document.querySelector('.qa-dialog');
const qaTarget = document.querySelector('#qa-target');
qaDialog.querySelector('button').addEventListener('click', () => qaDialog.close());

document.addEventListener('click', (event) => {
  const link = event.target.closest('a[data-qa-url]');
  if (!link) return;

  event.preventDefault();
  if (qaDialog.open) return;
  qaTarget.textContent = link.dataset.qaUrl;
  qaDialog.showModal();
});

if ('IntersectionObserver' in window) {
  const sticky = document.querySelector('.mobile-bar');
  const heroCta = document.querySelector('.hero-cta');
  const observer = new IntersectionObserver(([entry]) => {
    sticky.toggleAttribute('data-idle', entry.intersectionRatio === 1);
  }, { threshold: 1, rootMargin: '0px 0px -65px 0px' });
  observer.observe(heroCta);
}

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const canAnimate = () => !reducedMotion.matches && !navigator.connection?.saveData;
const assetRoot = new URL('../', document.currentScript.src);

function whenVisible(element, options, callback) {
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    if (canAnimate()) callback();
  }, options);
  observer.observe(element);
}

function animateProgramCount(number) {
  const final = Number(number.textContent);
  let start;
  const tick = (now) => {
    start ??= now;
    const progress = canAnimate() ? Math.min(1, (now - start) / 520) : 1;
    number.textContent = Math.floor(final * progress);
    if (progress === 1) number.dataset.counted = '';
    else requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

async function underlineBenefit(element) {
  try {
    const { annotate } = await import('./vendor/rough-notation-0.5.1.mjs');
    await document.fonts.ready;
    if (!canAnimate()) return;
    const annotation = annotate(element, {
      type: 'underline',
      color: '#fdc800',
      strokeWidth: 2,
      padding: 3,
      iterations: 1,
      animationDuration: 480
    });
    annotation.show();
    element.classList.add('is-annotated');
    reducedMotion.addEventListener('change', () => {
      annotation.remove();
      element.classList.remove('is-annotated');
    }, { once: true });
  } catch {
    // Keep the CSS underline when the optional module is unavailable.
  }
}

function loadLottie() {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = new URL('js/vendor/lottie-light-5.13.0.min.js', assetRoot);
    script.onload = () => resolve(window.lottie);
    script.onerror = reject;
    document.head.append(script);
  });
}

async function animatePmbSteps(illustration) {
  try {
    const lottie = await loadLottie();
    if (!canAnimate()) return;
    const animation = lottie.loadAnimation({
      container: illustration.querySelector('.steps-art-player'),
      renderer: 'svg',
      loop: false,
      autoplay: false,
      path: new URL('motion/pmb-steps.json', assetRoot).href
    });

    const restoreStatic = () => illustration.classList.remove('is-playing');
    animation.addEventListener('DOMLoaded', () => {
      if (!canAnimate()) return;
      illustration.classList.add('is-playing');
      animation.play();
    });
    animation.addEventListener('complete', () => {
      restoreStatic();
      illustration.dataset.played = '';
    });
    animation.addEventListener('data_failed', restoreStatic);
    reducedMotion.addEventListener('change', () => {
      animation.destroy();
      restoreStatic();
    }, { once: true });
  } catch {
    // The CSS illustration is already visible.
  }
}

if (canAnimate() && 'IntersectionObserver' in window) {
  const count = document.querySelector('[data-path-count]');
  const benefit = document.querySelector('.hero-highlight');
  const steps = document.querySelector('.steps-art');
  whenVisible(count, { threshold: .8 }, () => animateProgramCount(count));
  window.addEventListener('load', () => {
    whenVisible(benefit, { threshold: .8 }, () => underlineBenefit(benefit));
    whenVisible(steps, { rootMargin: '120px' }, () => animatePmbSteps(steps));
  }, { once: true });
}
