<script lang="ts">
  import type {IconButtonProps} from 'Catalyst/components/IconButton';
  import {
    IconButton as Button,
    IconButton,
  } from 'Catalyst/components/IconButton';
  import {Menu} from 'Catalyst/components/Menu';
  import {MenuItemDefault} from 'Catalyst/components/MenuItemDefault';
  import Investment from 'Components/TaAutomations/Engage/Investment.svelte';
  import {alertStore} from 'Store/LocalAlertStore';
  import {getHoldingStatement} from 'Store/taAutomations/purchases';
  import type {Holding} from 'Types/TaAutomations/Engage/types';
  import {dollarsToString} from 'Utility/formatters/currency';
  import {humanShortDate} from 'Utility/formatters/dates';
  import {integerMask} from 'Utility/formatters/mask';

  export let holding: Holding;
  export let profileId: number;
  export let disableAutoClose: boolean = false;

  let showInvestments = false;
  let icon: IconButtonProps['icon'] = 'expand_more';
  let downloadStatementMenuOpen = false;

  const toggleShowInvestments = (): void => {
    showInvestments = !showInvestments;
  };

  $: icon = showInvestments ? 'expand_less' : 'expand_more';

  const getStatement = async (): Promise<void> => {
    try {
      downloadStatementMenuOpen = false;
      disableAutoClose = true;
      alertStore.setAlert({
        message:
          'The holding statement download is being prepared. This may take a few seconds as we gather all related statements.',
        type: 'info',
      });

      const {blob, filename} = await getHoldingStatement(
        profileId,
        holding.securityType
      );
      if (!blob) {
        throw new Error('No statement found');
      }

      alertStore.clear();
      disableAutoClose = false;
      alertStore.setAlert({
        message: 'Holdings statements are ready for download as a ZIP file',
        type: 'success',
      });

      // Create download link for the ZIP file using the filename from backend
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      const message = error.message || 'Error generating statement';
      alertStore.clear();
      disableAutoClose = false;
      alertStore.setAlert({
        message: message + '. Try again.',
        type: 'warning',
      });
    }
  };
</script>

<div
  class="border-solid border-[1px] border-gray-200 rounded-3xl"
  class:bg-[#fcfcfd]={!showInvestments}
  data-testid="holding-card"
>
  <div
    data-testid="name"
    class="font-normal text-sm text-gray-700 px-4 py-3 gap-8 flex justify-between items-center"
  >
    {holding.securityType}
    <div
      class="flex h-fit"
      data-testid={`${holding.securityType}-actions-menu`}
    >
      <Button
        icon="more_vert"
        data-testid={`${holding.securityType}-actions-menu-button`}
      />
      <Menu
        class="[&_li>*]:w-[18rem]"
        style="default"
        bind:open={downloadStatementMenuOpen}
      >
        <MenuItemDefault
          leadingIcon="download"
          label="Download Holdings Statement"
          on:click={getStatement}
        />
      </Menu>
    </div>
  </div>
  <div
    class="px-4 flex md:gap-[6rem] justify-between flex-col md:flex-row flex-wrap border-b border-gray-200"
  >
    <div data-testid="value">
      <div class="text-large font-medium text-gray-700">
        ${dollarsToString(holding.value)}
      </div>
      <div class="text-sm font-normal text-gray-600 pb-3">Invested</div>
    </div>
    <div data-testid="shares">
      <div class="text-large font-medium text-gray-700">
        {integerMask(holding.shares)} Shares
      </div>
      <div class="text-sm font-normal text-gray-600 pb-3">
        {holding.securityType}
      </div>
    </div>
    <div data-testid="last-updated" class="flex-1">
      <div class="text-large font-medium text-gray-700">
        {humanShortDate(holding.updatedAt)}
      </div>
      <div class="text-sm font-normal text-gray-600 pb-3">Last updated</div>
    </div>
  </div>
  <div
    data-testid="investment-info"
    class="w-full font-medium text-sm text-gray-700 py-2 bg-[#fcfcfd]"
    class:rounded-b-3xl={!showInvestments}
  >
    <div class="px-4 min-h-8 flex justify-between items-center">
      <div>Investments • {holding.certificates.length}</div>
      {#if holding.certificates.length > 0}
        <IconButton
          data-testid="collapse-button"
          style="tonal"
          class="cursor-pointer"
          size="sm"
          {icon}
          on:click={toggleShowInvestments}
        />
      {/if}
    </div>
  </div>
  {#if showInvestments}
    {#each holding.certificates as certificate}
      <Investment {certificate} securityType={holding.securityType} />
    {/each}
  {/if}
</div>
