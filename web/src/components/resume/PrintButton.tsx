'use client';

import { Printer } from 'lucide-react';
import { Button } from '../ui/button';

export function PrintButton({ label }: { label: string }) {
	return (
		<Button onClick={() => window.print()} className="px-12 text-2xl text-white w-min-0 print:hidden">
			<Printer color="white" size={40} />
		</Button>
	);
}
