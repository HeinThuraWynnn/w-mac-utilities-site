type PublicRelease = {
  url: string;
  version?: string;
  notesUrl?: string;
  architectures: Array<'Apple Silicon' | 'Intel'>;
};

type ProductVideo = { src: string; poster: string };

type ProductImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const site: {
  name: string;
  headline: string;
  description: string;
  url: string;
  minimumMacOS: string;
  release: PublicRelease | null;
  developer: { name: string; url: string };
  supportEmail: string;
  links: { support: string | null; privacy: string | null; terms: string | null; coffee: string | null };
  media: {
    icon: string;
    favicon: string;
    social: ProductImage | null;
    hero: ProductImage | null;
    recording: ProductImage | null;
    translation: ProductImage;
    demo: { preview: ProductVideo; walkthrough: ProductVideo } | null;
  };
} = {
  name: 'W Mac Utilities',
  headline: 'From screenshot to editable translation.',
  description: 'Capture a screenshot, blur private details, and turn text in the image into an editable translation. Also record your screen with optional audio and webcam.',
  url: 'https://wmacutilities.wynnsolutionsmyanmar.com/',
  minimumMacOS: '15',
  // Configure only after checking the signed and notarized public artifact.
  release: null,
  developer: { name: 'Wynn Solutions Myanmar', url: 'https://www.wynnsolutionsmyanmar.com/' },
  supportEmail: 'wynnsolutionsmyanmar@gmail.com',
  links: {
    support: '/support/',
    privacy: '/privacy/',
    terms: '/terms/',
    coffee: 'https://buymeacoffee.com/w_mac_utilities',
  },
  media: {
    icon: '/assets/app-icon.webp',
    favicon: '/assets/favicon.png',
    social: {
      src: '/assets/social-preview.jpg',
      alt: 'W Mac Utilities app icon on a deep red background',
      width: 1200,
      height: 630,
    },
    hero: {
      src: '/assets/portfolio/ocr-result.jpg',
      alt: 'W Mac Utilities OCR panel showing editable English text extracted from a museum notice',
      width: 1560,
      height: 700,
    },
    recording: null,
    translation: {
      src: '/assets/portfolio/translate-result.jpg',
      alt: 'W Mac Utilities Translate tab showing the original English museum notice and its Arabic translation',
      width: 1080,
      height: 1084,
    },
    demo: {
      preview: {
        src: '/assets/portfolio/motion-preview.mp4',
        poster: '/assets/portfolio/motion-poster.jpg',
      },
      walkthrough: {
        src: '/assets/portfolio/walkthrough.mp4',
        poster: '/assets/portfolio/walkthrough-poster.jpg',
      },
    },
  },
};
