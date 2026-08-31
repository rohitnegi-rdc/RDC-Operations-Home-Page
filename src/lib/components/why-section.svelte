<script lang="ts">
	import { revealGroup } from '$lib/actions/reveal';

	const features = [
		{
			n: '01',
			title: 'Unified platform',
			description: 'Every RDC operations app in one place.'
		},
		{
			n: '02',
			title: 'AI-powered',
			description: 'Intelligent tools trained on your operational data.'
		},
		{
			n: '03',
			title: 'Built for speed',
			description: 'Sub-100ms responses on modern infrastructure at scale.'
		}
	];
</script>

<section
	aria-label="Built around the way RDC operations work"
	class="border-t border-border py-24"
	use:revealGroup
>
	<div class="mx-auto max-w-6xl px-6">
		<p data-rv class="text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
			Why OPS.RDCC.AI
		</p>
		<h2 data-rv class="mt-4 max-w-lg text-4xl text-balance">
			Built around the way RDC operations work
		</h2>

		<div class="mt-12 border-t border-border">
			{#each features as feature (feature.n)}
				<div
					data-rv
					class="grid grid-cols-[3rem_1fr] items-baseline gap-x-4 border-b border-border py-6 sm:grid-cols-[3rem_16rem_1fr]"
				>
					<span class="font-mono text-sm text-muted-foreground">{feature.n}</span>
					<h3 class="text-xl font-semibold">{feature.title}</h3>
					<p class="col-span-2 mt-1 text-muted-foreground sm:col-span-1 sm:mt-0">
						{feature.description}
					</p>
				</div>
			{/each}
		</div>
	</div>
</section>
