<script lang="ts">
    import { user } from '$lib/stores';
    import { supabaseClient } from '$lib/supabase';
    import { Auth } from 'svelte-supabase-auth';
</script>

{#if $user}
    <div class="prose dark:prose-invert prose-stone mx-auto">
        <h2>Upcoming conferences</h2>
        <ul>
            <li>
                <a href="/conferences/1">Conference 1</a>
            </li>
            <li>
                <a href="/conferences/2">Conference 2</a>
            </li>
        </ul>
    </div>
{:else}
    <div class="max-w-screen-sm mx-auto">
        <Auth {supabaseClient} />
    </div>
{/if}