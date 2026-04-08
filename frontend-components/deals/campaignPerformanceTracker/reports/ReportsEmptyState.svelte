<script lang="ts">
  import Icon from 'Catalyst/components/Icon/Icon.svelte';

  export let issuerSelected: boolean = false;
  export let groupBySelected: boolean = false;
</script>

<div
  class="flex flex-col items-center justify-center px-6 py-12 bg-white border border-[#E7EAEF] rounded-xl w-full flex-1"
  data-testid="reports-empty-state"
>
  <div
    class="flex items-center justify-center w-12 h-12 rounded-sm bg-[--palettes-brand-color-50] mb-4"
  >
    <Icon name="tune" size="24dp" class="text-[--palettes-brand-color-300]" />
  </div>

  <h2 class="mb-2 text-xl font-semibold text-[#1E1E1E]">
    Complete the highlighted fields to build your report
  </h2>
  <p class="mb-8 text-sm text-[#6F7171] text-center max-w-xl">
    Choose an issuer, add at least one filter, and pick a group by. Once those
    are filled in, click Run report to generate the report table.
  </p>

  <div class="flex flex-row gap-4 flex-wrap justify-center">
    <div
      class="rounded-lg px-5 py-4 w-56 {issuerSelected
        ? 'bg-[--palettes-brand-color-50] border-[--palettes-brand-color-50]'
        : 'bg-[--palettes-warning-50] border-[--palettes-warning-50]'}"
      data-testid="reports-empty-state-issuer"
    >
      <p class="text-xs font-medium text-[#667085] mb-1">Issuer</p>
      <p class="text-xs text-[#6F7171]">Pick who this report is for.</p>
    </div>

    <div
      class="rounded-lg px-5 py-4 w-56 {groupBySelected
        ? 'bg-[--palettes-brand-color-50] border-[--palettes-brand-color-50]'
        : 'bg-[--palettes-warning-50] border-[--palettes-warning-50]'}"
      data-testid="reports-empty-state-group-by"
    >
      <p class="text-xs font-medium text-[#667085] mb-1">Group by</p>
      <p class="text-xs text-[#6F7171]">Choose how rows should be grouped.</p>
    </div>
  </div>
</div>
