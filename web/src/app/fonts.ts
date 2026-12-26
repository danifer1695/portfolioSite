import { Cabin, Hammersmith_One, Overpass } from 'next/font/google';

//The resume's fonts, for the pages that share its look. Import them in a page and not in the layout, so that other
//pages don't download them. No preload for the same reason: the header's prefetched links would preload them everywhere
const hammersmithOne = Hammersmith_One({ variable: '--font-hammersmith-one', subsets: ['latin'], weight: '400', preload: false });
const cabin = Cabin({ variable: '--font-cabin', subsets: ['latin'], preload: false });
const overpass = Overpass({ variable: '--font-overpass', subsets: ['latin'], weight: '700', preload: false });

//Put this class on an element to use the font-resume-* utilities inside it
export const resumeFonts = `${hammersmithOne.variable} ${cabin.variable} ${overpass.variable}`;
