<script lang="ts">
  import Badge from 'Catalyst/components/Badge/Badge.svelte';

  export let text: string;
</script>

<div
  class="flex items-center font-normal text-sm gap-2 mt-1"
  data-testid="summary-card-component"
>
  <span class="text-[--palettes-neutral-800]">
    {text}
  </span>

  <Badge label="Completed" semantic="success" size="sm" />
</div>
