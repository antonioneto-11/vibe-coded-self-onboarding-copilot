<script lang="ts">
  import type {
    Certificate,
    SubscriptionAgreementResponse,
  } from 'Types/TaAutomations/Engage/types';
  import {IconButton} from 'Catalyst/components/IconButton';
  import Popover from 'Catalyst/components/Popover/Popover.svelte';
  import {IconButton as Button} from 'Catalyst/components/IconButton';
  import {dollarsToString} from 'Utility/formatters/currency';
  import {integerMask} from 'Utility/formatters/mask';
  import {humanShortDate} from 'Utility/formatters/dates';
  import Menu from 'Catalyst/components/Menu/Menu.svelte';
  import MenuItemDefault from 'Catalyst/components/MenuItemDefault/MenuItemDefault.svelte';
  import api from 'Utility/api';
  import {ApiTarget} from 'Types/api';
  import {alerts} from 'Store/globalStore';

  export let certificate: Certificate;
  export let securityType: string;

  $: hasInvestor = !!certificate.investorId;

  const handleDownloadAgreement = async (): Promise<void> => {
    try {
      const response = await api.get(
        ApiTarget.V1,
        `investors/${certificate.investorId}/agreement`
      );

      if (!response.ok) {
        throw 'Error downloading subscription agreement';
      }

      const responseJson: SubscriptionAgreementResponse = await response.json();

      window.open(responseJson.url, '_blank');
    } catch (error) {
      console.error(error);
      alerts.add('danger', error || 'Error downloading subscription agreement');
    }
  };

  const handleViewInvestmentSummary = (): void => {
    window.open(certificate.subscriptionLink, '_blank');
  };
</script>

<div
  data-testid="investment-summary"
  class="flex flex-col md:flex-row flex-basis-[40%] flex-wrap justify-between px-4 py-3 bg-white last:rounded-b-3xl border-t border-gray-200"
>
  <div
    data-testid="investment-name"
    class="flex-1 pr-4 md:order-first md:flex-grow"
  >
    <div class="text-m font-medium text-gray-600">
      {certificate.dealTitle}
    </div>
    <div class="flex">
      <div class="text-sm font-normal text-gray-600 pr-2">
        {integerMask(certificate.shares)}
        Shares • {humanShortDate(certificate.date, true)}
      </div>
      <div class="h-fit">
        <IconButton class="cursor-pointer p-0" size="sm" icon="info" />
      </div>
      <Popover
        header={certificate.dealTitle}
        badgeLabel={certificate.state}
        badgeSemantic={'warning'}
        placement="top"
        class="w-96 border-solid border-[1px] border-gray-200"
      >
        <div
          class="flex justify-between items-center bg-white rounded-b-2xl p-4"
        >
          <div>
            <p class="text-m font-medium text-gray-600">
              {integerMask(certificate.shares)} Shares
            </p>
            <p class="text-sm font-normal text-gray-600">
              {securityType}
            </p>
          </div>
          <div>
            <p class="text-m font-medium text-gray-600">
              {humanShortDate(certificate.date, true)}
            </p>
            <p class="text-sm font-normal text-gray-600">
              {certificate.source === 'DealMaker' ? 'Investment' : 'Issuance'} date
            </p>
          </div>
        </div>
      </Popover>
    </div>
  </div>
  <div
    data-testid="other-investment-info"
    class="flex flex-col md:flex-row justify-between md:basis-1/2 gap-[8px] mt-[16px] md:mt-0"
  >
    <div
      class="flex flex-col md:flex-row gap-[16px] md:gap-[48px] md:mr-[16px]"
    >
      <div data-testid="value">
        <div class="text-m font-medium text-gray-600">
          ${dollarsToString(certificate.investmentAmount)}
        </div>
        <div class="text-sm font-normal text-gray-600">
          ${dollarsToString(certificate.pricePerShare)} / Share
        </div>
      </div>
      <div data-testid="provider">
        <div class="text-m font-medium text-gray-600">Certificate #</div>
        <div class="text-sm font-normal text-gray-600">
          {certificate.certificateNumber}
        </div>
      </div>
      <div data-testid="state" class="flex-1">
        <div class="text-m font-medium text-gray-600">{certificate.state}</div>
        <div class="text-sm font-normal text-gray-600">
          {humanShortDate(certificate.issuedAt, true)}
        </div>
      </div>
    </div>
    {#if hasInvestor}
      <div class="flex h-fit" data-testid="actions-menu">
        <Button icon="more_vert" data-testid="actions-menu-button" />
        <Menu class="[&_li>*]:w-[18rem]" style="default">
          <MenuItemDefault
            leadingIcon="download"
            label="Download subscription agreement"
            on:click={handleDownloadAgreement}
          />
          {#if certificate.subscriptionLink}
            <MenuItemDefault
              leadingIcon="open_in_new"
              label="View investment summary"
              on:click={handleViewInvestmentSummary}
            />
          {/if}
        </Menu>
      </div>
    {/if}
  </div>
</div>
