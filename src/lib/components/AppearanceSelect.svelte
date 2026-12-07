<script lang="ts">
  /**
   * The header's appearance control (a template package's appearanceControl): Site default, Light or Dark. The choice
   * is remembered in the browser and applied before paint by the script SitePage.svelte writes; "Site default" clears
   * it. The first render is the same when prerendering and in the browser ("site"); the stored choice is read after
   * hydration.
   */
  import { onMount } from 'svelte';

  const KEY = 'sketchfront-appearance';
  let choice = $state<'site' | 'light' | 'dark'>('site');

  onMount(() => {
    try {
      const stored = localStorage.getItem(KEY);
      if (stored === 'light' || stored === 'dark') choice = stored;
    } catch { /* Storage can be disabled. */ }
  });

  function choose(event: Event) {
    const next = (event.currentTarget as HTMLSelectElement).value as 'site' | 'light' | 'dark';
    choice = next;
    const root = document.documentElement;
    root.dataset.background = next === 'site' ? (root.dataset.siteBackground ?? 'light') : next;
    try {
      if (next === 'site') localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, next);
    } catch { /* Apply the choice for this page even without storage. */ }
  }
</script>

<select class="appearance-select" aria-label="Appearance" value={choice} onchange={choose}>
  <option value="site">Site default</option>
  <option value="light">Light</option>
  <option value="dark">Dark</option>
</select>
