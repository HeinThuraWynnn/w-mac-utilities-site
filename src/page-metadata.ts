import { site } from './site.config.ts';

export const pages = {
  '/': { file: 'index.html', title: `${site.name} | Screenshot, OCR & Screen Recording for Mac`, description: 'Capture and annotate screenshots, extract and translate text with OCR, and record your Mac screen with optional audio and webcam.' },
  '/privacy/': { file: 'privacy/index.html', title: `Privacy Policy | ${site.name}`, description: 'How W Mac Utilities handles screenshots, recordings, on-device text recognition and translation, and diagnostic data.' },
  '/terms/': { file: 'terms/index.html', title: `Terms of Service | ${site.name}`, description: 'Read the terms for installing and using W Mac Utilities, including responsible screen recording and handling captured material.' },
  '/support/': { file: 'support/index.html', title: `Support | ${site.name}`, description: `Report a bug or suggest an improvement to ${site.name}.` },
};
