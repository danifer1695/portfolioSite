'use client';

import { Printer } from 'lucide-react';
import { Button } from '../ui/button';

export function PrintButton({ label }: { label: string }) {
	return (
		<Button
			onClick={() => window.print()}
			aria-label={label}
			//Centered on the sheet's corner (105mm is half of A4's width). The 12px minimum keeps it
			//on screen when the sheet fills the width, and the raised position on small screens keeps it off the photo.
			//The 'ring' puts the page color behind the focus outline, which crosses the sheet's navy banner
			className="
				absolute
				left-[max(12px,calc(50%-105mm))]
				-top-5
				z-10
				size-12
				-translate-1/2
				p-0
				print:hidden
				md:top-0
				md:size-14
				focus-visible:ring-6
				focus-visible:ring-background
			"
		>
			<Printer size={28} />
		</Button>
	);
}
