<script lang="ts">
	import './layout.css';

	let { children } = $props();
</script>

<svelte:head><link rel="icon" type="image/gif" href="/favicon.gif" /></svelte:head>
{@render children()}
