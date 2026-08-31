<script lang="ts">
	const links = [
		{ label: 'Applications', href: '#applications' },
		{ label: 'Company', href: '#about' },
		{ label: 'Contact', href: '#contact' }
	];
</script>

<footer class="border-t border-border py-12">
	<div class="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 text-center sm:flex-row sm:justify-between sm:text-left">
		<div>
			<p class="font-display text-lg font-extrabold tracking-tight">
				OPS<span class="text-green">.</span>RDCC<span class="text-green">.</span>AI
			</p>
			<p class="mt-1 text-sm text-muted-foreground">© 2026 RDC Concrete (India) Limited.</p>
		</div>

		<nav class="flex gap-6 text-sm font-medium text-muted-foreground">
			{#each links as link (link.href)}
				<a href={link.href} class="transition-colors hover:text-foreground">{link.label}</a>
			{/each}
		</nav>

		<p class="text-xs text-muted-foreground">Developed by Rohit Negi</p>
	</div>
</footer>
