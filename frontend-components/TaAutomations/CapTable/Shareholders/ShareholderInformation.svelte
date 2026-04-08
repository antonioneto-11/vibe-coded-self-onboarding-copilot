<script lang="ts">
  import Badge from 'Catalyst/components/Badge/Badge.svelte';
  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import {
    shareholderInformationMock,
    semanticVariants,
  } from 'Utility/taAutomations/capTable';
  import type {ShareholderInformation} from 'Utility/taAutomations/capTable/types';
  import ProfileTypeBadge from 'Components/TaAutomations/InvestorProfileManagement/Common/ProfileTypeBadge.svelte';

  export let shareholderInformation: ShareholderInformation =
    shareholderInformationMock;

  const {
    firstName,
    lastName,
    status,
    email,
    phone,
    tags,
    notes,
    investorProfiles,
    shareholderLink,
  } = shareholderInformation;
</script>

<div class="p-6" data-testid="main-container">
  <section data-testid="contact-information">
    <div
      class="flex gap-3 items-center text-[#354764] font-semibold text-lg leading-7"
    >
      <p>{firstName}&nbsp;{lastName}</p>
      <a
        href={shareholderLink}
        target="_blank"
        rel="noreferrer"
        class="pt-1"
        data-testid="shareholder-link"
      >
        <Icon name="open_in_new" size="16dp" />
      </a>
      <button class="pt-1" type="button">
        <Icon name="edit" size="16dp" />
      </button>
    </div>
    <div class="mt-1 text-[#919191] font-normal text-sm leading-none">
      <p>{status}</p>
    </div>
    <div class="mt-2 text-[#354764] font-normal text-sm leading-none">
      <p>{email}</p>
    </div>
    {#if phone}
      <div
        class="mt-6 flex gap-1 items-center text-[#475467] font-medium text-sm leading-none"
      >
        <Icon name="call" size="16dp" />
        <p data-testid="phone-number">{phone}</p>
      </div>
    {/if}
  </section>
  {#if tags.length > 0}
    <section class="mt-6" data-testid="tags">
      <h3 class="text-[#354764] font-semibold text-sm leading-7">Tags</h3>
      <div class="mt-2 flex flex-wrap gap-1">
        {#each tags as tag, index}
          <Badge
            label={tag}
            semantic={semanticVariants[index % semanticVariants.length]}
          />
        {/each}
      </div>
    </section>
  {/if}
  {#if notes}
    <section class="mt-6" data-testid="notes">
      <h3 class="text-[#354764] font-semibold text-sm leading-7">Notes</h3>
      <div class="mt-2 text-[#475467] font-normal text-sm leading-5">
        <p>{notes}</p>
      </div>
    </section>
  {/if}
  {#if investorProfiles.length > 0}
    <hr class="my-6 border-t border-gray-100" data-testid="separator" />
    <section data-testid="profiles">
      <h3 class="text-[#354764] font-semibold text-base leading-7">
        Investor Profiles
      </h3>
      {#each investorProfiles as investorProfile, index}
        <div class="py-4" data-testid={`profile-${index}`}>
          <div class="flex gap-2 items-center mb-4">
            <p
              class="text-[#354764] font-semibold text-sm leading-5"
              data-testid={`profile-name-${index}`}
            >
              {investorProfile.name}
            </p>
            <div data-testid={`profile-type-${index}`}>
              <ProfileTypeBadge profileType={investorProfile.kind} />
            </div>
          </div>
          <div>
            <p class="mb-1 text-[#919191] font-normal text-sm leading-5">
              Total Invested
            </p>
            <div class="flex gap-1 items-center">
              <p
                class="text-[#344054] font-bold text-xl"
                data-testid={`profile-investment-amount-${index}`}
              >
                {investorProfile.investmentAmount}
              </p>
              <p class="text-[#475467] font-normal text-sm">
                /&nbsp;<span
                  data-testid={`profile-number-of-securities-${index}`}
                  >{investorProfile.numberOfSecurities}</span
                >
                {#if Number(investorProfile.numberOfSecurities) > 1}
                  Securities
                {:else}
                  Security
                {/if}
              </p>
            </div>
          </div>
        </div>
      {/each}
    </section>
  {/if}
</div>
