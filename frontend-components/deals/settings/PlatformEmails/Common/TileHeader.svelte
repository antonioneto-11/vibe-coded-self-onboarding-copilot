<script lang="ts">
  export let title: string;
</script>

<div class="py-2 flex justify-between items-center">
  <div class="text-[var(--palettes-slate-blue-350)] text-xs font-semibold">
    {title}
  </div>
  <slot name="controls" />
</div>
