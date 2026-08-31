<script lang="ts">
	import { countUp } from '$lib/actions/reveal';

	const stats = [
		{ value: 1, decimals: 0, suffix: '', label: 'Application live' },
		{ value: 500, decimals: 0, suffix: '+', label: 'Users' },
		{ value: 100, decimals: 0, suffix: '+', label: 'Plants' },
		{ value: 99.9, decimals: 1, suffix: '%', label: 'Uptime' }
	];

	let suffixVisible = $state(stats.map(() => false));
</script>

<section aria-label="Platform at a glance" class="pb-4">

	<div class="mx-auto max-w-6xl px-6">
		<div
			class="grid grid-cols-2 divide-x divide-y divide-border/60 rounded-2xl border border-border bg-card sm:grid-cols-4 sm:divide-y-0"
		>
			{#each stats as stat, i (stat.label)}
				<div class="flex flex-col items-start justify-center gap-1.5 px-8 py-9">
					<p class="font-mono text-4xl font-medium text-foreground">
						<span
							use:countUp={{
								value: stat.value,
								decimals: stat.decimals,
								delay: i * 0.12,
								onComplete: () => (suffixVisible[i] = true)
							}}>0</span
						><span
							class="align-top text-lg text-green transition-opacity duration-200"
							class:opacity-0={!suffixVisible[i]}>{stat.suffix}</span
						>
					</p>
					<p
						class="flex items-center gap-1.5 text-xs font-semibold tracking-[0.15em] text-muted-foreground uppercase"
					>
						<span class="size-1 rounded-full bg-green"></span>
						{stat.label}
					</p>
				</div>
			{/each}
		</div>
	</div>

</section>
