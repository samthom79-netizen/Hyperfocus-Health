/**
 * Photos and brand images. Kept in src/assets so the build converts them to
 * AVIF/WebP at the sizes each page needs (the originals are 3.5-5.5 MB PNGs).
 *
 * Alt text lives with the image so it is never forgotten.
 */
import type { ImageMetadata } from 'astro';
import headshot from '../assets/photos/dr-sam-headshot.png';
import desk from '../assets/photos/dr-sam-desk.png';
import consult from '../assets/photos/dr-sam-consult.png';
import logoIcon from '../assets/brand/logo-icon.png';
import wordmark from '../assets/brand/wordmark.png';
import wordmarkShamrock from '../assets/brand/wordmark-shamrock.png';
import wordmarkAdhd from '../assets/brand/wordmark-adhd.png';

export interface SiteImage {
  src: ImageMetadata;
  alt: string;
}

export const images = {
  /** PRIMARY photo of Sam. Closest likeness. Use on /about and in DoctorCard. */
  headshot: {
    src: headshot,
    alt: 'Dr Sam Thomas, specialist GP, in navy scrubs with a stethoscope',
  },
  /** Secondary: keep small (max 640px wide). */
  desk: {
    src: desk,
    alt: 'Dr Sam Thomas at his desk with a laptop, ready for a video appointment',
  },
  /** Secondary: keep small (max 640px wide). */
  consult: {
    src: consult,
    alt: 'Dr Sam Thomas listening during a video appointment, notepad beside his laptop',
  },
  /** Shamrock icon from Sam's logo (scripts/make-logo-assets.mjs). Decorative next to the wordmark. */
  logoIcon: {
    src: logoIcon,
    alt: '',
  },
  /** "SHAMROCK ADHD" wordmark from Sam's logo (navy). The header link's aria-label carries the name. */
  wordmark: {
    src: wordmark,
    alt: '',
  },
  /** The two words on their own, stacked in the header on narrow phones. */
  wordmarkShamrock: {
    src: wordmarkShamrock,
    alt: '',
  },
  wordmarkAdhd: {
    src: wordmarkAdhd,
    alt: '',
  },
} satisfies Record<string, SiteImage>;
