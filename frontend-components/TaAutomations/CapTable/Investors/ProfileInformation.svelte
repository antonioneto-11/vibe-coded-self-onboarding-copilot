<script lang="ts">
  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import Accordion from 'Components/Common/Accordion/Accordion.svelte';
  import ProfileTypeBadge from 'Components/TaAutomations/InvestorProfileManagement/Common/ProfileTypeBadge.svelte';
  import type {InvestorInfo} from 'Utility/taAutomations/capTable/types';
  import {investorInfo as investorInfoMock} from 'Utility/taAutomations/capTable';

  export let investorInfo: InvestorInfo = investorInfoMock;
  const isOpen = true;

  $: hasMembers = investorInfo.members.length > 0;
</script>

<div class="module p-6" data-testid="main-info">
  <ProfileTypeBadge profileType={investorInfo.kind} />
  <h3 class="text-[#354764] font-[600] leading-7 pt-1 pb-1">
    {investorInfo.name}
  </h3>
  <p class="text-sm text-[#919191] pb-1" data-testid="main-location">
    {investorInfo.location}
  </p>
  <p class="text-sm text-[#354764]" data-testid="main-email">
    {investorInfo.email}
  </p>
  <div
    class="flex flex-row gap-2 items-start pt-6 pb-4 text-[#98a2b3] max-w-[185px]"
  >
    <Icon name="home_work" />
    <p class="text-sm text-[#475467]" data-testid="main-address">
      {investorInfo.address}
    </p>
  </div>
  <div class="flex flex-row gap-2 items-start text-[#98a2b3]">
    <Icon name="call" />
    <p
      class="text-sm text-[#475467] font-[500]"
      data-testid="main-phone-number"
    >
      {investorInfo.phone}
    </p>
  </div>
</div>
{#if hasMembers}
  <div class="module members-container p-6" data-testid="members">
    <Accordion borderless {isOpen}>
      <div slot="header" class="text-[#354764] font-[600] leading-6">
        Members
      </div>
      <div slot="content">
        {#each investorInfo.members as member, index}
          <div class="mb-2">
            <Accordion borderless>
              <div
                slot="header"
                class="text-[#354764] text-[14px] font-[600] leading-5"
              >
                {member.name}
                <div class="member-kind ml-2 mr-2">{member.type}</div>
              </div>
              <div slot="content" class="pt-1">
                <div
                  class="flex flex-row gap-2 items-start mb-2 text-[#98a2b3]"
                >
                  <Icon name="call" />
                  <p
                    class="text-sm text-[#475467] font-[500]"
                    data-testid="member-phone-number-{index}"
                  >
                    {member.phone}
                  </p>
                </div>
                <div
                  class="flex flex-row gap-2 items-start mb-2 text-[#98a2b3] max-w-[185px]"
                >
                  <Icon name="home_work" />
                  <p
                    class="text-sm text-[#475467]"
                    data-testid="member-address-{index}"
                  >
                    {member.address}
                  </p>
                </div>
              </div>
            </Accordion>
          </div>
        {/each}
      </div>
    </Accordion>
  </div>
{/if}

<style>
  .module + .module {
    border-top: 1px solid #f2f4f7;
  }

  .member-kind {
    display: inline-flex;
    padding: 0.125rem 0.5rem;
    justify-content: center;
    align-items: center;
    border-radius: 0.25rem;
    border: 1px solid #f2f4f7;
    background: #fff;
    font-size: 12px;
    font-weight: 500;
    line-height: 18px;
  }
</style>
