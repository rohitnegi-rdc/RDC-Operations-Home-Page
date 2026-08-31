<script lang="ts">
	import { onMount, onDestroy } from 'svelte';

	const steps = [
		{
			n: '01',
			title: 'Batching plant',
			description: 'Cement, flyash and aggregate metered and mixed at the plant.'
		},
		{
			n: '02',
			title: 'Transit mixer',
			description: 'The drum keeps turning en route, tracked in real time.'
		},
		{
			n: '03',
			title: 'Delivery site',
			description: 'Pour confirmed on site, logged against the job.'
		},
		{
			n: '04',
			title: 'Dashboard',
			description: 'Every batch rolls up into one operational view.'
		}
	];

	// Relative (0–1) positions of each node inside the canvas — ported verbatim
	// from OPS RDCC AI v2.html's `pos` array in `flowSetup()`.
	const pos: [number, number][] = [
		[0.15, 0.24],
		[0.4, 0.72],
		[0.64, 0.46],
		[0.88, 0.22]
	];

	let outerEl: HTMLDivElement = $state()!;
	let canvasEl: HTMLCanvasElement = $state()!;
	let cardEls: HTMLButtonElement[] = $state([]);
	let fillEls: HTMLDivElement[] = $state([]);

	let active = $state(0);
	let fillPercents = $state([0, 0, 0]);

	function colors() {
		const cs = getComputedStyle(document.documentElement);
		const g = (n: string) => cs.getPropertyValue(n).trim();
		return {
			stroke: g('--foreground'),
			medium: g('--muted-foreground'),
			faint: g('--border'),
			accent: g('--green'),
			surface: g('--card')
		};
	}

	function drawHalo(ctx: CanvasRenderingContext2D, c: ReturnType<typeof colors>, isActive: boolean) {
		if (!isActive) return;
		ctx.save();
		ctx.strokeStyle = c.accent;
		ctx.lineWidth = 2;
		ctx.beginPath();
		ctx.arc(0, 0, 78, 0, Math.PI * 2);
		ctx.stroke();
		ctx.restore();
	}

	function drawBatchingPlant(
		ctx: CanvasRenderingContext2D,
		x: number,
		y: number,
		s: number,
		t: number,
		c: ReturnType<typeof colors>,
		isActive: boolean
	) {
		ctx.save();
		ctx.translate(x, y);
		ctx.scale(s, s);
		drawHalo(ctx, c, isActive);
		ctx.lineWidth = 1.6 / s;
		ctx.lineCap = 'round';
		ctx.lineJoin = 'round';
		ctx.fillStyle = c.surface;
		ctx.strokeStyle = c.stroke;
		[-36, -4].forEach((sx, idx) => {
			ctx.strokeRect(sx, -62, 24, 42);
			ctx.beginPath();
			ctx.moveTo(sx, -20);
			ctx.lineTo(sx + 12, -2);
			ctx.lineTo(sx + 24, -20);
			ctx.stroke();
			const levelY = -50 + Math.sin(t * 1.5 + idx) * 6;
			ctx.strokeStyle = c.medium;
			ctx.beginPath();
			ctx.moveTo(sx + 5, levelY);
			ctx.lineTo(sx + 19, levelY);
			ctx.stroke();
			ctx.strokeStyle = c.stroke;
		});
		ctx.beginPath();
		ctx.moveTo(-24, -2);
		ctx.lineTo(-24, 12);
		ctx.moveTo(8, -2);
		ctx.lineTo(8, 12);
		ctx.stroke();
		ctx.strokeStyle = c.medium;
		ctx.setLineDash([4, 4]);
		ctx.lineDashOffset = -t * 24;
		ctx.beginPath();
		ctx.moveTo(-6, 14);
		ctx.lineTo(-6, 30);
		ctx.stroke();
		ctx.setLineDash([]);
		ctx.strokeStyle = c.stroke;
		ctx.beginPath();
		ctx.arc(-6, 46, 16, 0, Math.PI * 2);
		ctx.stroke();
		ctx.save();
		ctx.translate(-6, 46);
		ctx.rotate(t * 3);
		ctx.strokeStyle = c.accent;
		ctx.beginPath();
		ctx.moveTo(-10, 0);
		ctx.lineTo(10, 0);
		ctx.moveTo(0, -10);
		ctx.lineTo(0, 10);
		ctx.stroke();
		ctx.restore();
		ctx.strokeStyle = c.stroke;
		ctx.beginPath();
		ctx.moveTo(-14, 60);
		ctx.lineTo(-6, 74);
		ctx.lineTo(2, 60);
		ctx.stroke();
		ctx.restore();
	}

	function drawTransitMixer(
		ctx: CanvasRenderingContext2D,
		x: number,
		y: number,
		s: number,
		t: number,
		c: ReturnType<typeof colors>,
		isActive: boolean
	) {
		ctx.save();
		ctx.translate(x, y);
		ctx.scale(s, s);
		drawHalo(ctx, c, isActive);
		ctx.lineWidth = 1.6 / s;
		ctx.lineCap = 'round';
		ctx.lineJoin = 'round';
		ctx.fillStyle = c.surface;
		ctx.strokeStyle = c.stroke;
		ctx.strokeRect(-58, 6, 90, 14);
		ctx.fillRect(18, -22, 26, 32);
		ctx.strokeRect(18, -22, 26, 32);
		ctx.fillRect(26, -16, 12, 10);
		ctx.strokeRect(26, -16, 12, 10);
		ctx.save();
		ctx.translate(-16, -8);
		ctx.rotate(-0.18);
		ctx.beginPath();
		ctx.moveTo(-32, -12);
		ctx.lineTo(18, -20);
		ctx.lineTo(30, 0);
		ctx.lineTo(18, 20);
		ctx.lineTo(-32, 12);
		ctx.closePath();
		ctx.fillStyle = c.surface;
		ctx.fill();
		ctx.stroke();
		ctx.strokeStyle = c.medium;
		for (let o = -22; o <= 22; o += 11) {
			const sx = o + Math.sin(t * 2.5 + o * 0.1) * 6;
			ctx.beginPath();
			ctx.moveTo(sx, -14);
			ctx.lineTo(sx + 8, 14);
			ctx.stroke();
		}
		ctx.restore();
		ctx.strokeStyle = c.stroke;
		[-40, -18, 30].forEach((wx) => {
			ctx.beginPath();
			ctx.arc(wx, 20, 9, 0, Math.PI * 2);
			ctx.fillStyle = c.surface;
			ctx.fill();
			ctx.stroke();
			const a = t * 4;
			ctx.strokeStyle = c.accent;
			ctx.beginPath();
			ctx.moveTo(wx + Math.cos(a) * 9, 20 + Math.sin(a) * 9);
			ctx.lineTo(wx - Math.cos(a) * 9, 20 - Math.sin(a) * 9);
			ctx.stroke();
			ctx.strokeStyle = c.stroke;
		});
		ctx.restore();
	}

	function drawDeliverySite(
		ctx: CanvasRenderingContext2D,
		x: number,
		y: number,
		s: number,
		t: number,
		c: ReturnType<typeof colors>,
		isActive: boolean
	) {
		ctx.save();
		ctx.translate(x, y);
		ctx.scale(s, s);
		drawHalo(ctx, c, isActive);
		ctx.lineWidth = 1.6 / s;
		ctx.lineCap = 'round';
		ctx.lineJoin = 'round';
		ctx.strokeStyle = c.stroke;
		ctx.fillStyle = c.surface;
		const bob = Math.sin(t * 1.4) * 4;
		ctx.beginPath();
		ctx.moveTo(0, -58 + bob);
		ctx.bezierCurveTo(-20, -58 + bob, -20, -30 + bob, 0, -6 + bob);
		ctx.bezierCurveTo(20, -30 + bob, 20, -58 + bob, 0, -58 + bob);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.beginPath();
		ctx.arc(0, -42 + bob, 7, 0, Math.PI * 2);
		ctx.stroke();
		ctx.strokeStyle = c.accent;
		ctx.beginPath();
		ctx.moveTo(0, -6 + bob);
		ctx.lineTo(0, 30);
		ctx.stroke();
		ctx.strokeStyle = c.stroke;
		ctx.beginPath();
		ctx.moveTo(-46, 46);
		ctx.lineTo(-28, 30);
		ctx.lineTo(28, 30);
		ctx.lineTo(46, 46);
		ctx.closePath();
		ctx.stroke();
		ctx.beginPath();
		ctx.moveTo(-46, 46);
		ctx.lineTo(46, 46);
		ctx.stroke();
		ctx.restore();
	}

	function drawDashboard(
		ctx: CanvasRenderingContext2D,
		x: number,
		y: number,
		s: number,
		t: number,
		c: ReturnType<typeof colors>,
		isActive: boolean
	) {
		ctx.save();
		ctx.translate(x, y);
		ctx.scale(s, s);
		drawHalo(ctx, c, isActive);
		ctx.lineWidth = 1.6 / s;
		ctx.lineCap = 'round';
		ctx.lineJoin = 'round';
		ctx.strokeStyle = c.stroke;
		ctx.fillStyle = c.surface;
		ctx.fillRect(-70, -50, 140, 100);
		ctx.strokeRect(-70, -50, 140, 100);
		ctx.strokeRect(-62, -42, 60, 38);
		ctx.beginPath();
		for (let wx = -62; wx <= -2; wx += 3) {
			const wy = -23 + Math.sin(wx * 0.2 + t * 4) * 9;
			wx === -62 ? ctx.moveTo(wx, wy) : ctx.lineTo(wx, wy);
		}
		ctx.strokeStyle = c.accent;
		ctx.stroke();
		ctx.strokeStyle = c.stroke;
		ctx.strokeRect(2, -42, 60, 38);
		const bars = [12, 22, 9, 26, 16];
		bars.forEach((bh, i) => {
			const dh = bh + Math.sin(t * 2 + i) * 5;
			const bx = 6 + i * 11;
			ctx.fillStyle = c.surface;
			ctx.fillRect(bx, -4 - dh, 8, dh);
			ctx.strokeRect(bx, -4 - dh, 8, dh);
		});
		ctx.strokeRect(-62, 4, 124, 38);
		ctx.strokeStyle = c.medium;
		[12, 20, 28].forEach((ly, i) => {
			const len = i % 2 === 0 ? 100 : 60;
			ctx.beginPath();
			ctx.moveTo(-56, ly);
			ctx.lineTo(-56 + len, ly);
			ctx.stroke();
		});
		ctx.fillStyle = c.accent;
		ctx.beginPath();
		ctx.arc(58, -38, 2.5, 0, Math.PI * 2);
		ctx.fill();
		ctx.restore();
	}

	const drawFns = [drawBatchingPlant, drawTransitMixer, drawDeliverySite, drawDashboard];

	onMount(() => {
		const ctx = canvasEl.getContext('2d')!;
		let dpr = Math.min(window.devicePixelRatio || 1, 2);
		let t = 0;
		let raf = 0;
		let visible = true;
		let io: IntersectionObserver;
		let scrollTrigger: any;
		let mm: any;
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		const size = () => {
			const r = canvasEl.getBoundingClientRect();
			canvasEl.width = r.width * dpr;
			canvasEl.height = r.height * dpr;
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		};
		size();
		window.addEventListener('resize', size);

		io = new IntersectionObserver(
			(e) => {
				visible = e[0].isIntersecting;
				if (visible && !raf) loop();
			},
			{ threshold: 0.01 }
		);
		io.observe(outerEl);

		const setActive = (i: number) => {
			i = Math.max(0, Math.min(steps.length - 1, i));
			active = i;
		};

		const setProgress = (p: number) => {
			p = Math.max(0, Math.min(1, p));
			const seg = 1 / (steps.length - 1);
			fillPercents = fillPercents.map((_, i) =>
				Math.max(0, Math.min(1, (p - i * seg) / seg)) * 100
			);
			setActive(Math.floor(p * (steps.length - 0.001)));
		};

		const draw = () => {
			const r = canvasEl.getBoundingClientRect();
			const c = colors();
			ctx.clearRect(0, 0, r.width, r.height);
			ctx.strokeStyle = c.medium;
			ctx.lineWidth = 1.2;
			ctx.setLineDash([5, 5]);
			ctx.lineDashOffset = -t * 18;
			ctx.beginPath();
			pos.forEach(([px, py], i) => {
				const x = r.width * px;
				const y = r.height * py;
				i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
			});
			ctx.stroke();
			ctx.setLineDash([]);
			const scale = Math.min(r.width, r.height) / 520;
			pos.forEach(([px, py], i) =>
				drawFns[i](ctx, r.width * px, r.height * py, scale, t, c, i === active)
			);
		};

		const loop = () => {
			t += 0.015;
			draw();
			raf = !reduced && visible ? requestAnimationFrame(loop) : 0;
		};
		loop();

		(async () => {
			const gsapModule = await import('gsap');
			const gsap = gsapModule.default;
			const { ScrollTrigger } = await import('gsap/ScrollTrigger');
			gsap.registerPlugin(ScrollTrigger);

			mm = gsap.matchMedia();

			mm.add('(min-width: 768px)', () => {
				const dist = steps.length * 380;
				scrollTrigger = ScrollTrigger.create({
					trigger: outerEl,
					start: 'top 110px',
					end: '+=' + dist,
					pin: true,
					pinSpacing: true,
					anticipatePin: 1,
					invalidateOnRefresh: true,
					onUpdate: (self: { progress: number }) => setProgress(self.progress)
				});
			});

			mm.add('(max-width: 767px)', () => {
				const triggers = cardEls.map((card, i) =>
					ScrollTrigger.create({
						trigger: card,
						start: 'top 65%',
						end: 'bottom 45%',
						onToggle: (self: { isActive: boolean }) => {
							if (self.isActive) setActive(i);
						}
					})
				);
				return () => triggers.forEach((tr: any) => tr.kill());
			});
		})();

		onDestroy(() => {
			cancelAnimationFrame(raf);
			io?.disconnect();
			window.removeEventListener('resize', size);
			scrollTrigger?.kill();
			mm?.revert();
		});
	});
</script>

<section aria-label="Operational flow" class="border-t border-border py-20">
	<div class="mx-auto max-w-6xl px-6">
		<p class="text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">Flow</p>

		<div bind:this={outerEl} class="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_1.4fr]">
			<div class="flex flex-col gap-0">
				{#each steps as step, i (step.n)}
					<div>
						<button
							bind:this={cardEls[i]}
							type="button"
							onclick={() => (active = i)}
							class={[
								'w-full rounded-xl border p-6 text-left transition-colors duration-300',
								active === i ? 'border-green/30 bg-green/10' : 'border-border bg-card'
							]}
						>
							<div class="flex items-center gap-4">
								<span
									class={[
										'flex size-8 shrink-0 items-center justify-center rounded-md border font-mono text-xs transition-colors duration-300',
										active === i
											? 'bg-green border-green text-green-foreground'
											: 'border-border text-muted-foreground'
									]}
								>
									{step.n}
								</span>
								<h3 class={active === i ? 'font-semibold' : 'font-semibold text-foreground/50'}>
									{step.title}
								</h3>
							</div>
							<p
								class={[
									'mt-2 pl-12 text-sm',
									active === i ? 'text-muted-foreground' : 'text-muted-foreground/70'
								]}
							>
								{step.description}
							</p>
						</button>
						{#if i < steps.length - 1}
							<div class="relative ml-[2.75rem] h-4 w-px bg-border">
								<div
									bind:this={fillEls[i]}
									class="absolute inset-x-0 top-0 bg-green"
									style="height: {fillPercents[i]}%"
								></div>
							</div>
						{/if}
					</div>
				{/each}
			</div>

			<div class="min-h-[420px] rounded-2xl border border-border bg-card p-6">
				<canvas bind:this={canvasEl} class="h-full w-full"></canvas>
			</div>
		</div>
	</div>
</section>
