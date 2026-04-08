<script lang="ts">
  import Badge from 'Components/Common/Badge/Badge.svelte';
  import type {Badged, BadgeColor} from 'Types/common/badgedType';

  export let badges: Badged[] | string[] = [];
  export let defaultColor: BadgeColor = 'blue';

  const isKindBadged = (item: Badged | string): item is Badged =>
    typeof item === 'object';

  const label = (item: Badged | string): string =>
    isKindBadged(item) ? item?.label : item;
  const type = (item: Badged | string): string =>
    isKindBadged(item) ? item?.type : defaultColor;
</script>

<div class="badged-list" data-testid="badged-list">
  {#if badges && badges.length > 0}
    {#each badges as badge}
      <Badge text={label(badge)} type={type(badge)} />
    {/each}
  {/if}
</div>

<style lang="scss">
  .badged-list {
    white-space: nowrap;
    font-size: 0.875rem;
    line-height: 1.25rem;
    display: flex;
    gap: 0.25rem;
  }
</style>
