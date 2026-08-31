<script lang="ts">
	import { onMount } from 'svelte';
	import SiteHeader from '$lib/components/site-header.svelte';
	import HeroSection from '$lib/components/hero-section.svelte';
	import FlowSection from '$lib/components/flow-section.svelte';
	import WhySection from '$lib/components/why-section.svelte';
	import StatsSection from '$lib/components/stats-section.svelte';
	import ApplicationsSection from '$lib/components/applications-section.svelte';
	import CtaSection from '$lib/components/cta-section.svelte';
	import SiteFooter from '$lib/components/site-footer.svelte';

	// Every section wires up its own ScrollTrigger on mount, but the flow
	// section's scroll-pin changes total document height after that — so
	// positions computed before the pin lands are stale. Ports the original's
	// `ScrollTrigger.refresh()` calls after init / fonts.ready / window load.
	onMount(() => {
		let cancelled = false;
		(async () => {
			const { ScrollTrigger } = await import('gsap/ScrollTrigger');
			const refresh = () => !cancelled && ScrollTrigger.refresh();
			setTimeout(refresh, 300);
			setTimeout(refresh, 800);
			document.fonts?.ready.then(refresh);
			window.addEventListener('load', refresh, { once: true });
		})();
		return () => {
			cancelled = true;
		};
	});
</script>

<svelte:head>
	<title>OPS.RDCC.AI — RDC Operations Intelligence</title>
	<meta
		name="description"
		content="Your single gateway to every application, AI tool, and digital service powering RDC Concrete's operations across India."
	/>
</svelte:head>

<SiteHeader />

<main>
	<HeroSection />
	<FlowSection />
	<WhySection />
	<StatsSection />
	<ApplicationsSection />
	<CtaSection />
</main>

<SiteFooter />
