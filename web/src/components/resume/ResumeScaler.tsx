'use client';

import { useEffect, useRef } from 'react';

//Shrinks the A4 sheet to the space available. Expects the .resume-sheet element as its first child,
//and sets --resume-scale and --resume-height for the .resume-sheet rules in globals.css
export function ResumeScaler({ children }: { children: React.ReactNode }) {
	const frameRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const frame = frameRef.current;
		const sheet = frame?.firstElementChild;
		if (!frame || !(sheet instanceof HTMLElement)) return;

		//offsetWidth and offsetHeight ignore the transform, so they give the sheet's natural size
		const observer = new ResizeObserver(() => {
			frame.style.setProperty('--resume-scale', String(Math.min(1, frame.offsetWidth / sheet.offsetWidth)));
			frame.style.setProperty('--resume-height', `${sheet.offsetHeight}px`);
		});
		observer.observe(frame);
		observer.observe(sheet);

		return () => observer.disconnect();
	}, []);

	return (
		<div ref={frameRef} className="resume-frame">
			{children}
		</div>
	);
}
