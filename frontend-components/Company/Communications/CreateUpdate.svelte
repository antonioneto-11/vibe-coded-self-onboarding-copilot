<script lang="ts">
  import type {CommunicationResources} from 'Store/engage/issuer/CompanyCommunicationsStore';
  import {
    stepStore,
    specialLinks as specialLinksStore,
  } from 'Store/engage/issuer/CompanyCommunicationsStore';
  import type {Company} from 'Store/companiesStore';
  import {
    LABELS,
    STEPS,
  } from 'Utility/companies/communications/communicationsUtility';
  import {onMount} from 'svelte';
  import {newStyleStore} from 'Store/newStyleStore';
  import {companyFlags, currentUserId} from 'Store/companiesStore';
  import type {ISpecialLink} from '@beefree.io/sdk/types';
  import InformationModal from '../Common/InformationModal.svelte';
  import {originURL} from 'Utility/fetchAuth';
  import type {FreemiumEmailValidation} from 'Types/freemium/company';

  export let company: Company;
  export let companyCommunication: CommunicationResources = {};
  export let userId: number;
  export let step: string = 'compose_email';
  export let specialLinks: ISpecialLink[] = [];
  export let enableTemplates: boolean;
  export let showBackButton: boolean = true;
  export let newStyle: boolean = false;
  export let freemiumEmailValidation: FreemiumEmailValidation = {
    success: true,
    message: [],
  };
  export let shareholderIds: number[] = [];

  let showFreemiumEmailValidation = !freemiumEmailValidation.success;

  const companyName: string = company.name;
  const companyId: number = company.id;

  const engageUrl: URL = new URL(`/companies/${companyId}`, originURL);

  companyFlags.set({enableEmailEditor: true});
  stepStore.set(step);
  specialLinksStore.set(specialLinks);

  $: if ($stepStore && window) window.scrollTo({top: 0, behavior: 'smooth'});
  $: labels = LABELS[$stepStore];
  $: steps = STEPS[$stepStore];

  onMount(async () => {
    newStyleStore.set(newStyle);
    currentUserId.set(userId);
  });
</script>

{#if showBackButton}
  <div>
    <a
      class="btn btn-link mb-2"
      href="/companies/{companyId}"
      data-testId="go-back-button"
      ><i class="fal fa-fw fa-sm fa-arrow-circle-left" />
      {companyName}
    </a>
    <hr />
  </div>
{/if}

<InformationModal
  bind:show={showFreemiumEmailValidation}
  title="Upgrade to Premium!"
  body={freemiumEmailValidation?.message[0]}
  on:action={() => (window.location.href = engageUrl.toString())}
/>

<svelte:component
  this={steps}
  {labels}
  {company}
  {companyCommunication}
  {userId}
  templatesEnabled={enableTemplates}
  preselectedShareholdersIds={shareholderIds}
/>
