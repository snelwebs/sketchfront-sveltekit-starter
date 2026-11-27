<script lang="ts">
  /**
   * A published form of the website (settings/form/<group>): its fields, sent to the Websites API (forms/submit) from
   * the browser with the website's address, so the message arrives in its Sketchfront admin panel. No key: forms are
   * public, protected against spam by the CMS (a hidden honeypot field here).
   */
  import type { FormTarget, Json } from '#lib/shared/types';

  type Field = {
    name: string;
    type?: string;
    label?: string;
    placeholder?: string;
    helpText?: string;
    defaultValue?: string;
    width?: string;
    options?: { value: string; label: string }[];
    validation?: { required?: boolean; maxLength?: number };
  };

  let { form, target }: { form: Json; target: FormTarget } = $props();
  let errors = $state<Record<string, string>>({});
  let error = $state('');
  let busy = $state(false);
  let done = $state('');
  const uid = $derived(String(form.form?.uid ?? ''));
  const fields = $derived((form.fields ?? []) as Field[]);
  const messages = $derived((form.settings?.messages ?? {}) as Json);
  const failed = $derived(messages.formError || 'Sorry, your message could not be sent. Please try again later.');
  const required = $derived(messages.fieldDefaults?.required || 'This field is required.');
  const label = (field: Field) => `${field.label ?? field.name}${field.validation?.required ? ' *' : ''}`;

  async function submit(event: SubmitEvent) {
    event.preventDefault();
    const element = event.currentTarget as HTMLFormElement;
    const values: Record<string, string | boolean> = {};
    const missing: Record<string, string> = {};
    for (const field of fields) {
      const input = element.elements.namedItem(field.name) as HTMLInputElement | null;
      if (!input) continue;
      const value = field.type === 'consent' ? input.checked : input.value.trim();
      values[field.name] = value;
      if (field.validation?.required && (value === '' || value === false)) missing[field.name] = required;
    }
    errors = missing;
    error = '';
    if (Object.keys(missing).length) return;
    busy = true;
    try {
      const response = await fetch(`${target.api}/forms/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Auth-API-Website-Id': target.website, 'X-Content-Locale': form.form?.locale || target.locale },
        body: JSON.stringify({
          uid,
          revision: Number(form.form?.revision) || 0,
          values,
          honeypot: (element.elements.namedItem('__website') as HTMLInputElement | null)?.value || '',
          sourceUrl: location.href,
        }),
      });
      const body = await response.json().catch(() => null);
      if (response.ok && body?.data) {
        if (body.data.result === 'redirect' && typeof body.data.redirectUrl === 'string') {
          location.assign(body.data.redirectUrl);
          return;
        }
        done = body.data.message || 'Thank you!';
        return;
      }
      errors = body?.error?.fieldErrors || {};
      error = body?.error?.error || failed;
    } catch {
      error = failed;
    } finally {
      busy = false;
    }
  }
</script>

{#if done}
  <p class="form-done" role="status">{done}</p>
{:else}
  <form class="cms-form" novalidate onsubmit={submit}>
    <div class="hp" aria-hidden="true">
      <label>Leave this field empty <input type="text" name="__website" tabindex="-1" autocomplete="off" /></label>
    </div>
    <div class="form-grid">
      {#each fields as field (field.name)}
        {@const id = `f-${uid}-${field.name}`}
        {@const isRequired = !!field.validation?.required}
        {@const invalid = errors[field.name] ? true : undefined}
        <div class={['field', { half: field.width === 'half' }]}>
          {#if field.type === 'consent'}
            <label class="check"><input {id} type="checkbox" name={field.name} required={isRequired} aria-invalid={invalid} /> <span>{label(field)}</span></label>
          {:else}
            <label for={id}>{label(field)}</label>
            {#if field.type === 'textarea' || field.type === 'richtext'}
              <textarea {id} name={field.name} rows="5" required={isRequired} maxlength={field.validation?.maxLength} placeholder={field.placeholder} aria-invalid={invalid}></textarea>
            {:else if field.type === 'select'}
              <select {id} name={field.name} required={isRequired} aria-invalid={invalid}>
                <option value="" selected>—</option>
                {#each field.options ?? [] as option (option.value)}<option value={option.value}>{option.label}</option>{/each}
              </select>
            {:else}
              <input {id} name={field.name} type={field.type === 'email' || field.type === 'number' ? field.type : 'text'} required={isRequired}
                maxlength={field.validation?.maxLength} placeholder={field.placeholder} value={field.defaultValue} aria-invalid={invalid} />
            {/if}
            {#if field.helpText}<small class="help">{field.helpText}</small>{/if}
          {/if}
          {#if errors[field.name]}<small class="field-error" role="alert">{errors[field.name]}</small>{/if}
        </div>
      {/each}
    </div>
    {#if error}<p class="form-error" role="alert">{error}</p>{/if}
    <button class="btn btn-primary" type="submit" disabled={busy}>{form.settings?.submitLabel || 'Send'}</button>
  </form>
{/if}
