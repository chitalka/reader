import './reading-area.css';

export function updateReadingArea(root: CSSStyleDeclaration, visual: VisualViewport | null): void {
  if (!visual || Math.abs(visual.scale - 1) > 0.01) return;
  root.setProperty('--visual-height', visual.height + 'px');
  root.setProperty('--visual-top', visual.offsetTop + 'px');
}

const visual = window.visualViewport;
const sizeReader = () => updateReadingArea(document.documentElement.style, visual);
visual?.addEventListener('resize', sizeReader);
visual?.addEventListener('scroll', sizeReader);
window.addEventListener('resize', sizeReader);
window.addEventListener('orientationchange', sizeReader);
document.addEventListener('fullscreenchange', sizeReader);
sizeReader();

if (/Android/i.test(navigator.userAgent)) document.documentElement.toggleAttribute('data-android', true);
