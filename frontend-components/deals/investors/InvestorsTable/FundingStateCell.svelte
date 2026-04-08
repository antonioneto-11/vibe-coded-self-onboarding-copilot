<script context="module" lang="ts">
  import {BadgeColor} from 'Catalyst/components/Badge';

  /**
   * Normalizes a funding state value
   */
  const normalizeFundingState = (state: string): string => {
    return (state || '').toString().toLowerCase().trim();
  };

  /**
   * Determines the semantic color for a given funding state
   */
  export const getFundingStateSemantic = (state: string): BadgeColor => {
    const normalized = normalizeFundingState(state);

    if (normalized === 'funded') {
      return BadgeColor.SUCCESS;
    }

    return BadgeColor.ERROR;
  };
</script>

<script lang="ts">
  import {Badge} from 'Catalyst/components/Badge';

  export let value: string;

  const normalized = (value || '').toString().trim();
  const capitalized = normalized.charAt(0).toUpperCase() + normalized.slice(1);
  const semantic = getFundingStateSemantic(value);
</script>

{#if normalized}
  <Badge label={capitalized} {semantic} size="20dp" />
{/if}
