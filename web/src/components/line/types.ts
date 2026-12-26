import { GalleryImage } from '@/content/media';

export type Stop = {
	slug: string;
	title: string;
	subtitle: string;
	period: string; //formatted with lib/format's formatPeriod
	summary: readonly string[];
	links?: readonly { label: string; href: string }[];
	highlights: readonly string[];
	images: readonly GalleryImage[];
};
