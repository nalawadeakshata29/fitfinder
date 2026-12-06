export const DEFAULT_FORM = { bust: '', waist: '', hips: '', fit: 'regular', unit: 'cm' };
export const SAMPLE_FORM = { bust: '89', waist: '70', hips: '96', fit: 'regular', unit: 'cm' };
export const FITS = ['snug', 'regular', 'loose'];
export const FIT_HINT = {
  snug: 'Closer to the body',
  regular: 'A normal everyday fit',
  loose: 'Roomier and more relaxed',
};
export const LIMITS = { bust: [60, 160], waist: [40, 160], hips: [60, 180] }; // cm
export const CM_PER_IN = 2.54;
export const SIZE_ORDER = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL', '5XL'];
