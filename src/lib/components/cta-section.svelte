<script lang="ts">
	import { ArrowRight } from 'lucide-svelte';
	import { Button } from '$lib/components/ui/button';
	import { Input } from '$lib/components/ui/input';
	import { Label } from '$lib/components/ui/label';
	import * as Sheet from '$lib/components/ui/sheet';
	import { revealGroup } from '$lib/actions/reveal';

	let open = $state(false);

	const offerings = [
		{
			title: 'A growing operations platform',
			description: 'RDC TARA OPS is live today, with more RDC Concrete apps joining the same gateway as the ecosystem grows.',
			paths: [
				'M14 16h46v88H14z',
				'M25 34h24M25 46h24M25 58h14',
				'M25 72h11v11H25z',
				'M72 60h22',
				'M90 55l5 5-5 5',
				'M108 48h30v24h-30z',
				'M156 16h30v22h-30z',
				'M156 82h30v22h-30z',
				'M138 55l18-16',
				'M138 65l18 18'
			]
		},
		{
			title: 'AI grounded in real operations',
			description: 'RDC TARA OPS cites its sources and traces every answer back to approved operational data — not a black box.',
			circles: [
				[26, 42, 9],
				[26, 86, 9],
				[100, 24, 9],
				[100, 64, 9],
				[100, 104, 9],
				[174, 64, 9]
			],
			paths: [
				'M35 42l56-16M35 42l57 20M35 86l56 20M35 86l57-20',
				'M109 24l58 34M109 64h56M109 104l58-34',
				'M14 100c34-58 122-84 172-70'
			]
		},
		{
			title: 'Built for how RDC actually works',
			description: "Tools purpose-built around RDC Concrete's batching-to-delivery workflow, not generic off-the-shelf software.",
			paths: [
				'M28 10H10v100h18',
				'M172 10h18v100h-18',
				'M44 26h50v34H44z',
				'M106 26h50v34h-50z',
				'M44 72h50v34H44z',
				'M106 72h50v34h-50z',
				'M118 84h26M118 94h16',
				'M56 38h26M56 48h16'
			]
		}
	];

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		open = false;
	}
</script>

<section
	id="contact"
	aria-label="Looking to digitise your business?"
	class="border-t border-border py-24"
	use:revealGroup
>
	<div class="mx-auto max-w-6xl px-6">
		<p data-rv class="text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
			Work with us
		</p>
		<h2 data-rv class="mt-4 max-w-2xl text-4xl text-balance sm:text-5xl">
			Looking to digitise your business?
		</h2>
		<p data-rv class="mt-4 max-w-xl text-muted-foreground">
			We automate business operations and assist through intelligent applications — built around
			how your business actually works.
		</p>

		<div class="mt-10 grid gap-4 sm:grid-cols-3">
			{#each offerings as offering (offering.title)}
				<div
					data-rv
					class="rounded-xl border border-border bg-card p-6 transition-[transform,border-color] duration-320 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-green/40"
				>
					<div data-illowrap class="mb-6 -ml-1 w-[200px] max-w-full">
						<svg
							data-illo
							width="100%"
							height="80"
							viewBox="0 0 200 120"
							preserveAspectRatio="xMinYMid meet"
							aria-hidden="true"
						>
							{#each offering.circles ?? [] as [cx, cy, r] (cx + '-' + cy)}
								<circle {cx} {cy} {r} />
							{/each}
							{#each offering.paths as d (d)}
								<path {d} />
							{/each}
						</svg>
					</div>
					<h3 class="font-semibold">{offering.title}</h3>
					<p class="mt-1.5 text-sm text-muted-foreground">{offering.description}</p>
				</div>
			{/each}
		</div>

		<div data-rv>
			<Sheet.Root bind:open>
				<Sheet.Trigger>
					{#snippet child({ props })}
						<Button {...props} variant="outline" size="lg" class="mt-8 gap-1.5 rounded-lg">
							Get in touch
							<ArrowRight class="size-4" />
						</Button>
					{/snippet}
				</Sheet.Trigger>
				<Sheet.Content side="right" class="w-full gap-0 sm:max-w-md">
					<Sheet.Header>
						<Sheet.Title class="text-xs font-semibold tracking-[0.2em] uppercase"
							>Get in touch</Sheet.Title
						>
					</Sheet.Header>
					<form class="flex flex-1 flex-col gap-5 overflow-y-auto px-6" onsubmit={handleSubmit}>
						<div class="grid gap-1.5">
							<Label for="name" class="text-xs font-semibold tracking-wide uppercase">Name</Label>
							<Input id="name" name="name" required />
						</div>
						<div class="grid gap-1.5">
							<Label for="email" class="text-xs font-semibold tracking-wide uppercase"
								>Work email</Label
							>
							<Input id="email" name="email" type="email" required />
						</div>
						<div class="grid gap-1.5">
							<Label for="company" class="text-xs font-semibold tracking-wide uppercase"
								>Company</Label
							>
							<Input id="company" name="company" />
						</div>
						<div class="grid gap-1.5">
							<Label for="message" class="text-xs font-semibold tracking-wide uppercase"
								>Message</Label
							>
							<textarea
								id="message"
								name="message"
								rows="5"
								required
								class="border-input flex w-full rounded-md border bg-transparent px-3 py-2 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
							></textarea>
						</div>
						<Button type="submit" class="mt-1">Send message</Button>
						<p class="pb-6 text-sm text-muted-foreground">
							Or email us directly — <a
								href="mailto:rohit.negi@rdc.in"
								class="text-green underline underline-offset-4">rohit.negi@rdc.in</a
							>
						</p>
					</form>
				</Sheet.Content>
			</Sheet.Root>
		</div>
	</div>
</section>
