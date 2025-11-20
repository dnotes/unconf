<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import { onMount } from 'svelte';
	import { supabaseClient } from '$lib/supabase';
	import { user } from '$lib/stores';
	
	let { children } = $props();

	onMount(() => {
		// Get initial session
		supabaseClient.auth.getSession().then(({ data: { session } }) => {
			user.set(session?.user ?? null);
		});

		// Listen for auth state changes
		const {
			data: { subscription }
		} = supabaseClient.auth.onAuthStateChange((_event, session) => {
			user.set(session?.user ?? null);
		});

		return () => {
			subscription.unsubscribe();
		};
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children()}
