<script lang="ts">
  export let group = '';
  export let label = '';
  export let name = '';
  export let value = '';
</script>

<label
  class="gap-2 rounded-lg font-normal flex items-center !p-3 text-sm text-[var(--palettes-slate-blue-850,_#18263D)] border !border-[var(--palettes-slate-blue-25,_#F9FAFB)] bg-[var(--palettes-slate-blue-25,_#F9FAFB)] has-[:checked]:!border-[var(--palettes-brand-color-400,_#29A197)] has-[:checked]:bg-[var(--palettes-neutral-0,_#FFFFFF)]"
>
  <input
    class="border !border-[var(--palettes-neutral-100,_#F9FAFB)] checked:text-[var(--palettes-brand-color-400,_#29A197)] checked:!border-[var(--palettes-brand-color-400,_#29A197)] focus:ring-[var(--palettes-brand-color-400,_#29A197)]"
    type="radio"
    {name}
    {value}
    bind:group
  />
  <span>{label}</span>
</label>
