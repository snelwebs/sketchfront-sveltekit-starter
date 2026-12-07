<script lang="ts">
  import '../styles/global.css';
  // The selected template package's styles (vite.config.ts alias; an empty file for the default).
  import '@sketchfront/template-styles';

  let { children } = $props();
</script>

{@render children()}
