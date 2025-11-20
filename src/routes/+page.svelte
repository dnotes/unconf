<script lang="ts">
  import { supabaseClient } from '$lib/supabase';
    import { Auth } from 'svelte-supabase-auth';
</script>
<div class="max-w-screen-sm mx-auto">
    <Auth {supabaseClient} />
</div>