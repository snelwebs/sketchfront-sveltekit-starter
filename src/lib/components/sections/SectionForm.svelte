<script lang="ts">
  /** The section's published form (formGroup; the page's View carries it), or nothing. */
  import type { Json, SiteView } from '#lib/shared/types';
  import CmsForm from '../CmsForm.svelte';
  import { getForms } from './forms-context';

  let { section }: { section: Json; site?: SiteView } = $props();
  const forms = getForms();
  const form = $derived(forms.forms[String(section.formGroup ?? '').replace(/[^A-Za-z0-9._-]+/g, '-')]);
</script>

{#if form && forms.target}<CmsForm {form} target={forms.target} />{/if}
