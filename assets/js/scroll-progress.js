const bar = document.querySelector('.reading-progress');

if (bar && !CSS.supports('animation-timeline: scroll()')) {
	const updateProgress = () => {
		const scrollable = document.documentElement.scrollHeight - window.innerHeight;
		const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
		bar.style.transform = `scaleX(${progress})`;
	};

	updateProgress();
	window.addEventListener('scroll', updateProgress, { passive: true });
	window.addEventListener('resize', updateProgress, { passive: true });
}
