<script lang="ts">
  import ThreeDotsDropdown from 'Components/Common/Dropdowns/ThreeDotsDropdown.svelte';
  import {currentUser} from 'Store/currentUserStore';
  import {
    getCapTableExport,
    getShareholderReport,
  } from 'Utility/taAutomations/capTable/data';

  export let companyId: string;

  const handleDownloadCapTable = async () => {
    try {
      await getCapTableExport(companyId, $currentUser.id);
    } catch (error) {
      console.error('Failed to download cap table:', error);
    }
    window.location.assign(`${window.location.origin}/exports`);
  };

  const handleDownloadShareholderReport = async () => {
    try {
      const response = await getShareholderReport(companyId);
      if (response.downloadUrl) {
        window.open(response.downloadUrl, '_blank');
      }
    } catch (error) {
      console.error('Failed to download shareholder report:', error);
    }
  };
</script>

<div
  data-testid="dropdown-menu"
  class="flex flex-row gap-4 w-full md:w-auto flex-wrap flex-shrink"
>
  <div class="h-full flex items-center">
    <ThreeDotsDropdown>
      <div slot="buttons-list">
        <button
          data-testid="download-cap-table-button"
          class="w-56 px-4 my-1 py-2 text-gray-600 text-sm leading-5 text-left hover:bg-gray-100"
          on:click={handleDownloadCapTable}
        >
          Download Table
        </button>
        <button
          data-testid="download-shareholder-report-button"
          class="w-56 px-4 my-1 py-2 text-gray-600 text-sm leading-5 text-left hover:bg-gray-100"
          on:click={handleDownloadShareholderReport}
        >
          Download Shareholder Report
        </button>
      </div>
    </ThreeDotsDropdown>
  </div>
</div>
