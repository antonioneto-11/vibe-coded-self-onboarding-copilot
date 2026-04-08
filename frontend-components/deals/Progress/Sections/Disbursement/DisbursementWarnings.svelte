<script lang="ts">
  import Warning from 'Components/Warning.svelte';
  import type {WarningResponse} from 'Types/warning';
  import {WarningType} from 'Types/warning';

  export let warnings: WarningResponse = [];

  /**
   * Prioritizes disbursement warnings with the following precedence:
   * 1. Minimum funding warning takes precedence over Form C filing warning
   * 2. Monthly limit warning takes precedence over email campaign warning
   * This prioritization is specific to disbursement request warnings.
   *
   * Note: The warning types used here MUST match the type strings defined in
   * app/models/concerns/deal/disbursement_request/warning_notifiable.rb
   *
   * If you add/remove/change warning types in the backend, you MUST update:
   * 1. The WarningType enum in app/frontend/types/warning.ts
   * 2. This component's type comparisons
   * 3. Any other frontend components that use these warning types
   *
   * Current warning types that must stay synchronized:
   * - MINIMUM_FUNDING_CONDITIONS_MET
   * - MAX_DISBURSEMENT_REQUESTS_PER_MONTH
   * - FILING_DATE_THRESHOLD
   * - EMAIL_CAMPAIGN_SCHEDULED
   * - FORM_C_END_DATE_PASSED
   */
  $: prioritizedWarnings = prioritizeDisbursementWarnings(warnings);

  const prioritizeDisbursementWarnings = (
    warnings: WarningResponse
  ): WarningResponse => {
    if (warnings.length === 0) return warnings;

    const hasMinimumFunding = warnings.some(
      w => w.type === WarningType.MINIMUM_FUNDING_CONDITIONS_MET
    );
    const hasMonthlyLimit = warnings.some(
      w => w.type === WarningType.MAX_DISBURSEMENT_REQUESTS_PER_MONTH
    );
    const hasFormCEndDatePassed = warnings.some(
      w => w.type === WarningType.FORM_C_END_DATE_PASSED
    );

    return warnings.filter(warning => {
      // Priority 1: Hide Form C filing warning if minimum funding warning is present
      if (
        hasMinimumFunding &&
        warning.type === WarningType.FILING_DATE_THRESHOLD
      ) {
        return false;
      }

      // Priority 2: Hide email campaign warning if monthly limit warning is present
      if (
        hasMonthlyLimit &&
        warning.type === WarningType.EMAIL_CAMPAIGN_SCHEDULED
      ) {
        return false;
      }

      // Priority 3: Hide all other warnings if Form C end date has passed (highest priority)
      if (
        hasFormCEndDatePassed &&
        warning.type !== WarningType.FORM_C_END_DATE_PASSED
      ) {
        return false;
      }

      return true;
    });
  };
</script>

<Warning warnings={prioritizedWarnings} />
