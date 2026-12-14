/**
 * Shared spice palette tokens.
 * Kept in a tiny standalone module so the 3D showcase UI can read the colours
 * without eagerly downloading the three.js bundle.
 */

export const SPICE_PALETTES = {
  saffron: {
    id: 'saffron',
    label: 'Kesar',
    labelHi: 'केसर',
    curry: '#D9541E',
    glow: '#FBBF24',
    swatch: '#F59E0B',
  },
  turmeric: {
    id: 'turmeric',
    label: 'Haldi',
    labelHi: 'हल्दी',
    curry: '#E0A806',
    glow: '#FDE047',
    swatch: '#EAB308',
  },
  chilli: {
    id: 'chilli',
    label: 'Mirch',
    labelHi: 'मिर्च',
    curry: '#B91C1C',
    glow: '#FB7185',
    swatch: '#EF4444',
  },
  mint: {
    id: 'mint',
    label: 'Pudina',
    labelHi: 'पुदीना',
    curry: '#15803D',
    glow: '#86EFAC',
    swatch: '#22C55E',
  },
};

export const SPICE_PALETTE_LIST = Object.values(SPICE_PALETTES);
