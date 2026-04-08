<script context="module" lang="ts">
  import {BadgeColor} from 'Catalyst/components/Badge';
  import {InvestmentStatus} from 'Types/InvestmentStatus';

  /**
   * Helper function to check if a value matches an investment status
   */
  const matchesStatus = (value: string, status: InvestmentStatus): boolean => {
    return value.toLowerCase().trim() === status.toLowerCase();
  };

  /**
   * Determines the semantic color for a given investment status
   */
  export const getStatusSemantic = (status: string): BadgeColor => {
    if (matchesStatus(status, InvestmentStatus.INVESTMENT_CANCELLED)) {
      return BadgeColor.ERROR;
    }
    if (matchesStatus(status, InvestmentStatus.COMPLETE)) {
      return BadgeColor.SUCCESS;
    }
    if (matchesStatus(status, InvestmentStatus.PAYMENT_RECEIVED)) {
      return BadgeColor.WARNING;
    }
    if (matchesStatus(status, InvestmentStatus.INVESTMENT_STARTED)) {
      return BadgeColor.NEUTRAL;
    }

    return BadgeColor.INFO; // default
  };
</script>

<script lang="ts">
  import {Badge} from 'Catalyst/components/Badge';

  export let value: string;

  const normalized = (value || '').toString().trim();
  const semantic = getStatusSemantic(normalized);
</script>

{#if normalized}
  <Badge label={normalized} {semantic} size="20dp" />
{/if}
