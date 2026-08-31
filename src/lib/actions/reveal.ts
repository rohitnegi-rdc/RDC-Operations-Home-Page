import type { Action } from 'svelte/action';

/**
 * Ports the original site's `sectionReveals()`: every `[data-rv]` descendant
 * fades + slides up on scroll-in, staggered — see OPS RDCC AI v2.html's
 * bundled script (`gsap.to(items, { opacity: 1, y: 0, duration: 0.62,
 * ease: 'power3.out', stagger: 0.07, scrollTrigger: { start: 'top 80%',
 * once: true } })`).
 */
export const revealGroup: Action<HTMLElement> = (node) => {
	let ctx: ReturnType<typeof import('gsap').default.context> | undefined;

	(async () => {
		const gsapModule = await import('gsap');
		const gsap = gsapModule.default;
		const { ScrollTrigger } = await import('gsap/ScrollTrigger');
		gsap.registerPlugin(ScrollTrigger);

		const items = node.querySelectorAll('[data-rv]');
		if (!items.length) return;

		const drawIcons = () => {
			node.querySelectorAll('svg[data-ico], svg[data-illo]').forEach((svg, i) => {
				if ((svg as HTMLElement).dataset.drawn) return;
				(svg as HTMLElement).dataset.drawn = '1';
				const parts = svg.querySelectorAll('*');
				gsap.fromTo(
					parts,
					{ strokeDasharray: 400, strokeDashoffset: 400 },
					{ strokeDashoffset: 0, duration: 0.9, ease: 'power2.out', delay: i * 0.08, stagger: 0.04 }
				);
			});
		};

		ctx = gsap.context(() => {
			gsap.set(items, { opacity: 0, y: 30 });
			gsap.to(items, {
				opacity: 1,
				y: 0,
				duration: 0.62,
				ease: 'power3.out',
				stagger: 0.07,
				scrollTrigger: { trigger: node, start: 'top 80%', once: true, onStart: drawIcons }
			});
		}, node);
	})();

	return {
		destroy() {
			ctx?.revert();
		}
	};
};

/** Ports the original's `counters()`: count 0 → value on scroll-in. */
export const countUp: Action<
	HTMLElement,
	{ value: number; decimals?: number; delay?: number; onComplete?: () => void }
> = (node, params) => {
	(async () => {
		const gsapModule = await import('gsap');
		const gsap = gsapModule.default;
		const { ScrollTrigger } = await import('gsap/ScrollTrigger');
		gsap.registerPlugin(ScrollTrigger);

		ScrollTrigger.create({
			trigger: node,
			start: 'top 80%',
			once: true,
			onEnter: () => {
				const o = { v: 0 };
				gsap.to(o, {
					v: params.value,
					duration: 1.3,
					delay: params.delay ?? 0,
					ease: 'expo.out',
					onUpdate: () => {
						node.textContent = o.v.toFixed(params.decimals ?? 0);
					},
					onComplete: () => params.onComplete?.()
				});
			}
		});
	})();

	return {};
};

/** Ports the original's `metricBars()`: bar fills scaleX 0 → value on scroll-in. */
export const barFill: Action<HTMLElement, { value: number; delay?: number }> = (node, params) => {
	(async () => {
		const gsapModule = await import('gsap');
		const gsap = gsapModule.default;
		const { ScrollTrigger } = await import('gsap/ScrollTrigger');
		gsap.registerPlugin(ScrollTrigger);

		gsap.set(node, { scaleX: 0, transformOrigin: 'left center' });
		ScrollTrigger.create({
			trigger: node,
			start: 'top 80%',
			once: true,
			onEnter: () => {
				gsap.to(node, {
					scaleX: (params.value ?? 0) / 100,
					duration: 0.7,
					ease: 'power3.out',
					delay: params.delay ?? 0
				});
			}
		});
	})();

	return {};
};
