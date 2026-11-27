<script lang="ts">
  /** Text lists (textGroups): label and value rows (contact details, facts). */
  import type { Json } from '#lib/shared/types';
  import { text } from '#lib/shared/content';

  let { groups }: { groups: unknown } = $props();
  const rows = $derived(Object.values((groups ?? {}) as Record<string, Json>)
    .map((row) => ({ title: text(row?.title), value: text(row?.value) }))
    .filter((row) => row.value));
</script>

{#if rows.length}
  <dl class="facts">
    {#each rows as row, i (i)}
      <div>
        {#if row.title}<dt>{row.title}</dt>{/if}
        <dd>{row.value}</dd>
      </div>
    {/each}
  </dl>
{/if}
