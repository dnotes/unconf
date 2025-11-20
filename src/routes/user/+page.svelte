<script lang="ts">
    import { Auth } from 'svelte-supabase-auth';
    import { supabaseClient } from '$lib/supabase';
</script>

<Auth {supabaseClient} />