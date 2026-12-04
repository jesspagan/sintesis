import { collectContrastChecks, contrastRatio } from './contrast-utils';

describe('contrastRatio', () => {
  it('is symmetric for opaque colors', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21);
    expect(contrastRatio('#ffffff', '#000000')).toBeCloseTo(21);
  });

  it('composites a translucent foreground over the background', () => {
    // Alpha 0x80 is 128/255, so black over white blends to 255 × 127/255 = 127 per channel
    expect(contrastRatio('#00000080', '#ffffff')).toBeCloseTo(contrastRatio('#7f7f7f', '#ffffff'));
  });

  it('composites a translucent background over the backdrop before measuring', () => {
    // The same blend as above, now as the surface under white text
    expect(contrastRatio('#ffffff', '#00000080', '#ffffff')).toBeCloseTo(contrastRatio('#ffffff', '#7f7f7f'));
  });

  it('needs a backdrop for a translucent background', () => {
    expect(() => contrastRatio('#ffffff', '#00000080')).toThrow('needs a backdrop');
  });

  it('rejects a translucent backdrop', () => {
    expect(() => contrastRatio('#ffffff', '#00000080', '#ffffff80')).toThrow('must be opaque');
  });
});

describe('collectContrastChecks', () => {
  it('names the entry when an optional field is not a string', () => {
    const manifest = { link: { background: '{a}', foreground: '{b}', required: '4.5:1', requiredHighContrast: 7 } };
    expect(() => collectContrastChecks(manifest)).toThrow('Contrast check link: requiredHighContrast must be a string, got 7');
  });
});
