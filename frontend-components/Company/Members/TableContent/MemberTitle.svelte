<script lang="ts">
  import ExportButtons from 'Components/Company/Members/ExportButtons.svelte';
  import ShareholderLedgerButton from 'Components/Company/Members/ShareholderLedgerButton.svelte';
  import {companyFlags} from 'Store/companiesStore';
  import Tooltip from 'Components/Engage/Tooltip.svelte';
  import HelpCircle from 'Components/Common/icons/HelpCircle.svelte';

  let subheadingText =
    'The member table below shows your community similar to a CRM or list of contacts.';
  let tooltipText = '';

  $: {
    if ($companyFlags.dmta && $companyFlags.shareholderLedgerEnabled) {
      subheadingText =
        'The table below shows your entire community, including contacts, followers, and investors. You can download your shareholder report by clicking the button to the right.';
      tooltipText =
        'Note: The shareholder report is updated based on account activity including changes to holdings. As shareholder information is added or changed, the report will be updated by the transfer agent within seven days. Minor changes such as address may take longer to reflect.';
    } else if ($companyFlags.dmta) {
      tooltipText =
        'Note: A shareholder report will be available for export from this page once processing is completed by the transfer agent. If you have any questions, please reach out to your transfer agent through info@dealmaker.tech.';
    }
  }
</script>

<div class="group_title">
  <div class="content-tab-header">
    <div class="header-container">
      <h2 class="title">Contacts</h2>
      <div class="buttons-container">
        {#if $companyFlags.shareholderLedgerEnabled}
          <ShareholderLedgerButton />
        {/if}
        <ExportButtons />
      </div>
    </div>
    <p class="subtitle">
      {subheadingText}
      {#if tooltipText}
        <Tooltip {tooltipText}>
          <HelpCircle />
        </Tooltip>
      {/if}
    </p>
  </div>
</div>

<style lang="scss">
  .group_title {
    padding-bottom: 1.25rem;
    border-bottom: 0.065rem solid #eaecf0;
  }

  .header-container {
    display: flex;
    flex-direction: column;
    justify-content: space-between;

    @media screen and (min-width: 576px) {
      flex-direction: row;
    }
  }

  .buttons-container {
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    margin: 0.25rem 0;

    @media screen and (min-width: 576px) {
      justify-content: space-between;
      margin: unset;
    }

    & :global(.btn) {
      @media screen and (max-width: 576px) {
        padding: 0.5rem 0.5rem;
        font-size: 0.9rem;
      }
    }
  }
</style>
