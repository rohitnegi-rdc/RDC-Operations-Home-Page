<script lang="ts">
	import { MessageSquarePlus } from 'lucide-svelte';
	import { revealGroup, barFill } from '$lib/actions/reveal';

	const app = {
		name: 'RDC TARA OPS',
		href: 'https://ops.rdcc.ai/opsmitra',
		description:
			'AI-powered operational support assistant that answers RDC Concrete, batching, ERP, IDS Edge, and process queries using approved knowledge-base context, citations, and traceable observability.',
		metrics: [
			{ label: 'Knowledge grounding', value: 92 },
			{ label: 'Response quality', value: 90 },
			{ label: 'Citation support', value: 88 },
			{ label: 'Query resolution', value: 85 },
			{ label: 'Trace visibility', value: 95 }
		]
	};
</script>

<section
	id="applications"
	aria-label="Applications"
	class="border-t border-border py-24"
	use:revealGroup
>
	<div class="mx-auto max-w-6xl px-6">
		<div class="flex items-end justify-between gap-4">
			<div>
				<p data-rv class="text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
					Our ecosystem
				</p>
				<h2 data-rv class="mt-4 text-4xl text-balance">Applications</h2>
				<p data-rv class="mt-3 max-w-md text-muted-foreground">
					Purpose-built tools powering every stage of RDC operations.
				</p>
			</div>
			<p
				class="hidden shrink-0 text-xs font-semibold tracking-wide text-muted-foreground uppercase sm:block"
			>
				More applications coming soon
			</p>
		</div>

		<div data-rv class="mt-12">
			<div class="max-w-2xl rounded-2xl border border-border bg-card p-8">
				<div class="flex items-center justify-between">
					<span class="flex size-11 items-center justify-center rounded-lg border border-border">
						<MessageSquarePlus class="size-5" strokeWidth={1.75} />
					</span>
					<span
						class="flex items-center gap-1.5 rounded-full border border-green/30 px-3 py-1 text-xs font-semibold tracking-wide text-green uppercase"
					>
						<span class="size-1.5 rounded-full bg-green"></span>
						Live
					</span>
				</div>

				<a href={app.href} target="_blank" rel="noreferrer" class="mt-6 block">
					<h3 class="text-2xl font-bold hover:underline">{app.name}</h3>
				</a>
				<p class="mt-3 text-muted-foreground">{app.description}</p>

				<div class="mt-6 flex flex-wrap gap-3 border-t border-border pt-6">
					{#each app.metrics as metric, i (metric.label)}
						<div class="min-w-[9rem] flex-1 space-y-1.5 rounded-lg border border-border px-3.5 py-2.5">
							<div class="flex items-baseline justify-between gap-2 text-sm">
								<span class="text-xs font-medium tracking-wide text-muted-foreground uppercase">
									{metric.label}
								</span>
								<span class="font-mono font-semibold">{metric.value}%</span>
							</div>
							<div class="h-1 w-full overflow-hidden rounded-full bg-muted">
								<div
									use:barFill={{ value: metric.value, delay: i * 0.08 }}
									class="h-full w-full origin-left rounded-full bg-green"
								></div>
							</div>
						</div>
					{/each}
				</div>
			</div>
		</div>
	</div>
</section>
