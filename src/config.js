/**
 * ============================================================================
 *  PERSONAL APOLOGY WEBSITE — CENTRAL CONFIGURATION
 * ============================================================================
 *  Edit this single file to customize:
 *   1. The 4-digit passcode (stored as a string to preserve leading zeros)
 *   2. The photographs on Page 2 and Page 3
 *   3. All headings, button labels, and your personal final apology message
 *   4. Liquid reveal threshold and decorative accents
 *
 *  Tip: To swap photos without changing paths, simply overwrite the files in:
 *       public/assets/photos/
 *         - page2-frame.jpg
 *         - page3-top.jpg
 *         - page3-bottom.svg (or change the path below to .jpg / .png)
 * ============================================================================
 */

export const CONFIG = {
  // 1. PASSCODE (Keep as a string so leading zeros like "0311" are preserved)
  passcode: '0311',

  // 2. PHOTOGRAPHS (Relative to public/ folder)
  images: {
    // Page 2: Photo inside the centerpiece picture frame
    framePhoto: './assets/photos/page2-frame.jpeg',
    framePhotoAlt: 'A cherished memory of us',

    // Page 3: Top photograph (initially visible, brushed away by cursor)
    revealTopPhoto: './assets/photos/page3-top.jpeg',
    revealTopPhotoAlt: 'Before you look closer',

    // Page 3: Bottom photograph (hidden underneath, progressively revealed)
    revealBottomPhoto: './assets/photos/page3-bottom.png',
    revealBottomPhotoAlt: 'Our hidden memory together',
  },

  // 3. PAGE 1 — THE HEART LOCK
  lockPage: {
    heading: 'key to my heart',
    errorMessage: 'you entered the wrong code',
  },

  // 4. PAGE 2 — THE PICTURE FRAME
  framePage: {
    buttonText: 'Apology to Bhutki',
  },

  // 5. PAGE 3 — LIQUID CURSOR REVEAL
  revealPage: {
    // Fraction of the bottom photo that must be uncovered (0.35 = 35%)
    revealThreshold: 0.35,
    // Subtle whisper prompt above the photo (fades out once she begins brushing)
    brushHint: 'move your cursor gently over the photo',
    // Exact apology text and button labels revealed after threshold
    apologyText: 'Forgive me please 🥺',
    forgiveButtonText: 'I forgive',
    notForgiveButtonText: 'I do not forgive',
  },

  // 6. THE "PLEASE 🥺" POPUP MODAL
  pleaseModal: {
    message: 'please 🥺',
    forgiveButtonText: 'I forgive',
    notForgiveButtonText: 'I do not forgive',
  },

  // 7. PAGE 4 — THE CUTE OUTRO (Edit your personal apology message here!)
  outroPage: {
    heading: 'I am very Sorry',
    // Replace this placeholder paragraph with your own heartfelt words:
    message:
      'I love you a lot and I am truly sorry for hurting you. ' +
      'You mean the entire world to me, everyday that we spend together, every moment we share, none of it can ever be replaced. ' +
      'I promise to listen closer, be more patient with you and love you like the way you want me to. ' +
      'I love you bhutki, more than I can ever express in words. ♥',
    signature: 'Always & forever yours, Gublu ♥',
  },

  // 8. DECORATIVE ACCENTS
  decorations: {
    // Set to false to reduce floating icons even further
    enabled: true,
    // Palette tokens used by floating SVG hearts, flowers, stars, and sparkles
    colors: {
      heartRed: '#E11D48',
      softPink: '#FF9EBB',
      lavender: '#C4B5FD',
      pastelYellow: '#FDE68A',
      cream: '#FFFDF7',
    },
  },
};
