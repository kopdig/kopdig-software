import localFont from 'next/font/local'

// Self-hosted fonts: latin subsets, SIL OFL 1.1 (licences in src/assets/fonts/licenses).
// The family names stay the ones index.css uses (--font-display, --font-type, --font-hand), so the generated
// @font-face rules replace the ones that lived there. Next wants every option written out as a literal.
// Only Gabarito and Courier Prime 400 are preloaded, as before.

export const gabarito = localFont({
  src: '../assets/fonts/gabarito-latin.woff2',
  weight: '400 900',
  style: 'normal',
  display: 'swap',
  adjustFontFallback: false,
  declarations: [
    { prop: 'font-family', value: 'Gabarito' },
    { prop: 'unicode-range', value: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' },
  ],
})

export const courierPrime400 = localFont({
  src: '../assets/fonts/courier-prime-latin-400.woff2',
  weight: '400',
  style: 'normal',
  display: 'swap',
  adjustFontFallback: false,
  declarations: [
    { prop: 'font-family', value: 'Courier Prime' },
    { prop: 'unicode-range', value: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' },
  ],
})

export const courierPrime700 = localFont({
  src: '../assets/fonts/courier-prime-latin-700.woff2',
  weight: '700',
  style: 'normal',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  declarations: [
    { prop: 'font-family', value: 'Courier Prime' },
    { prop: 'unicode-range', value: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' },
  ],
})

export const kalam = localFont({
  src: [
    { path: '../assets/fonts/kalam-latin-400.woff2', weight: '400', style: 'normal' },
    { path: '../assets/fonts/kalam-latin-700.woff2', weight: '700', style: 'normal' },
  ],
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  declarations: [
    { prop: 'font-family', value: 'Kalam' },
    { prop: 'unicode-range', value: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' },
  ],
})
