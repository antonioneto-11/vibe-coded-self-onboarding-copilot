<script lang="ts">
  import Icon from 'Catalyst/components/Icon/Icon.svelte';

  export let title: string;
</script>

<div class="flex gap-2" data-testid="list-item">
  <Icon
    class="text-[--palettes-brand-color-500]"
    name="check_circle"
    size="16dp"
    filled={true}
  />
  <p
    class="text-xs text-[--palettes-neutral-500] font-normal"
    data-testid="list-item-{title}"
  >
    {title}
  </p>
</div>
