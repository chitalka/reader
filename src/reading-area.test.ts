import { describe, expect, it } from 'vitest';
import { updateReadingArea } from './reading-area';

describe('reading area', () => {
  it('tracks browser controls without resizing the page during pinch zoom', () => {
    const style = document.createElement('div').style;
    const visual = { scale: 1, height: 625.5, offsetTop: 6 } as VisualViewport;
    updateReadingArea(style, visual);
    expect(style.getPropertyValue('--visual-height')).toBe('625.5px');
    expect(style.getPropertyValue('--visual-top')).toBe('6px');
    updateReadingArea(style, { ...visual, scale: 2, height: 312 });
    expect(style.getPropertyValue('--visual-height')).toBe('625.5px');
    updateReadingArea(style, { ...visual, height: 740, offsetTop: 0 });
    expect(style.getPropertyValue('--visual-height')).toBe('740px');
    expect(style.getPropertyValue('--visual-top')).toBe('0px');
  });

  it('leaves sizing to CSS when visualViewport is unavailable', () => {
    const style = document.createElement('div').style;
    updateReadingArea(style, null);
    expect(style.cssText).toBe('');
  });
});
