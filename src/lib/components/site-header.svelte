<script lang="ts">
	import { FileText, Sun, Moon, Menu, X } from 'lucide-svelte';
	import { Button } from '$lib/components/ui/button';

	let dark = $state(false);
	let mobileOpen = $state(false);

	function toggleTheme() {
		dark = !dark;
		document.documentElement.classList.toggle('dark', dark);
	}

	const links = [
		{ label: 'About', href: '#about' },
		{ label: 'Applications', href: '#applications' },
		{ label: 'Contact', href: '#contact' }
	];
</script>

<header class="bg-background/90 fixed inset-x-0 top-0 z-50 border-b backdrop-blur-sm">
	<div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
		<a href="#about" class="flex items-center gap-3">
			<span
				class="relative flex size-11 items-center justify-center rounded-xl border border-foreground/90"
			>
				<FileText class="size-5" strokeWidth={1.75} />
				<span class="bg-green absolute right-1.5 bottom-1.5 size-1.5 rounded-full"></span>
			</span>
			<span class="wordmark font-display text-2xl font-extrabold tracking-tight">
				OPS<span class="dot">.</span>RDCC<span class="dot">.</span><span class="accent-ai">AI</span>
			</span>
		</a>

		<nav
			class="hidden items-center gap-8 text-sm font-semibold tracking-wide text-muted-foreground uppercase md:flex"
		>
			{#each links as link (link.href)}
				<a href={link.href} class="transition-colors hover:text-foreground">{link.label}</a>
			{/each}
		</nav>

		<div class="flex items-center gap-2">
			<Button
				variant="outline"
				size="icon"
				class="rounded-lg"
				onclick={toggleTheme}
				aria-label="Switch colour theme"
			>
				{#if dark}
					<Moon class="size-4" />
				{:else}
					<Sun class="size-4" />
				{/if}
			</Button>
			<Button
				variant="outline"
				size="icon"
				class="rounded-lg md:hidden"
				onclick={() => (mobileOpen = !mobileOpen)}
				aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
			>
				{#if mobileOpen}
					<X class="size-4" />
				{:else}
					<Menu class="size-4" />
				{/if}
			</Button>
		</div>
	</div>

	{#if mobileOpen}
		<nav class="flex flex-col gap-1 border-t border-border px-6 py-4 md:hidden">
			{#each links as link (link.href)}
				<a
					href={link.href}
					class="rounded-md px-2 py-2 text-sm font-semibold tracking-wide text-muted-foreground uppercase hover:bg-muted hover:text-foreground"
					onclick={() => (mobileOpen = false)}
				>
					{link.label}
				</a>
			{/each}
		</nav>
	{/if}
</header>

<style>
  .dot { color: var(--green); }
  .accent-ai { color: var(--green); }
</style>
