<script lang="ts">
  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import ProgressBar from 'Components/Common/ProgressBar/ProgressBar.svelte';
  import {onMount} from 'svelte';
  import {codeUsageStore} from 'Store/deals/incentiveTiers/codeUsageStore';
  import {exportIncentiveCodes} from 'Utility/deals/incentive_tier/exportIncentiveCodes';
  import {downloadFile} from 'Utility/file/downloadFile';
  import {alerts} from 'Store/globalStore';

  export let dealId: number;

  let isDownloading = false;

  onMount(async () => {
    await codeUsageStore.fetchCodeUsage(dealId);
  });

  const handleExportCodes = async (): Promise<void> => {
    isDownloading = true;
    try {
      const file = await exportIncentiveCodes(dealId);
      downloadFile(file);
      alerts.add('success', 'CSV exported successfully');
    } catch (error) {
      console.error('Failed to export incentive codes:', error);
      alerts.add('danger', 'Failed to export CSV. Please try again.');
    } finally {
      isDownloading = false;
    }
  };
</script>

<div
  class="flex flex-col items-center w-full border-[1px] rounded-[1rem] border-[#EAECF5] bg-[#FCFCFD]"
  data-testid="code-usage"
>
  <div
    class="flex items-center self-stretch gap-[0.5rem] py-[0.75rem] px-[1.25rem]"
  >
    <Icon name="pin" size="24dp" class="text-[#667085]" />
    <p
      class="text-[1rem] font-normal font-weight-[500] leading-[1.5rem] text-[#344054] flex-1"
    >
      Track code usage
    </p>
    <button
      on:click={handleExportCodes}
      disabled={isDownloading}
      class="flex justify-center items-center py-[0.5rem] px-[1rem] gap-[0.5rem] rounded-full bg-[#D5EFEC] text-[#006A62] text-center text-[0.875rem] font-normal leading-[1.25rem] disabled:opacity-50 disabled:cursor-not-allowed"
      data-testid="export-codes-button"
    >
      <span>{isDownloading ? 'Downloading...' : 'Download CSV'}</span>
      <Icon name={isDownloading ? 'hourglass_empty' : 'download'} />
    </button>
  </div>
  <div
    class="flex flex-col items-center self-stretch py-[0.75rem] px-[1.25rem]"
  >
    <ProgressBar
      progress={$codeUsageStore.percentageUsedCodes}
      maxValue={100}
    />
    <div class="flex items-center justify-start w-full mt-2 gap-6 text-sm">
      <div class="flex items-center gap-2">
        <div class="w-2 h-2 rounded-full bg-teal-500" />
        <span class="text-gray-700"
          >Used codes {$codeUsageStore.percentageUsedCodes}%</span
        >
      </div>
      <div class="flex items-center gap-2">
        <div class="w-2 h-2 rounded-full bg-gray-300" />
        <span class="text-gray-700"
          >Unused codes {$codeUsageStore.percentageUnusedCodes}%</span
        >
      </div>
    </div>
  </div>
</div>
