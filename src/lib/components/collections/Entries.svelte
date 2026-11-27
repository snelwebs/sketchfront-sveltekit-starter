<script lang="ts">
  /** The entries in their family's design (index.ts: chooseEntries). */
  import type { Json, SiteView } from '#lib/shared/types';
  import { chooseEntries } from './index';

  let { entries, site, kind, family = '' }: { entries: Json[]; site: SiteView; kind: 'entry' | 'page-entry'; family?: string } = $props();
  const Design = $derived(chooseEntries(family));
</script>

<Design {entries} {site} {kind} />
