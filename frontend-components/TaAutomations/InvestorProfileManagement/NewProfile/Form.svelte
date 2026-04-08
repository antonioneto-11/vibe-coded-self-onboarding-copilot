<script lang="ts">
  import {entity} from 'Store/ibex/checkouts/profileStore';
  import {EntityTypes} from 'Store/investorProfile/profilesStore';

  import Individual from 'Components/TaAutomations/InvestorProfileManagement/NewProfile/Individual.svelte';
  import Joint from 'Components/TaAutomations/InvestorProfileManagement/NewProfile/Joint.svelte';
  import Trust from 'Components/TaAutomations/InvestorProfileManagement/NewProfile/Trust.svelte';
  import Corporation from 'Components/TaAutomations/InvestorProfileManagement/NewProfile/Corporation.svelte';
  import Managed from 'Components/TaAutomations/InvestorProfileManagement/NewProfile/Managed.svelte';
  import MainFormWrapper from 'Components/TaAutomations/InvestorProfileManagement/Common/MainFormWrapper.svelte';
</script>

{#if $entity.type === EntityTypes.INDIVIDUAL}
  <Individual />
{:else if $entity.type === EntityTypes.JOINT}
  <Joint />
{:else if $entity.type === EntityTypes.TRUST}
  <Trust />
{:else if $entity.type === EntityTypes.CORPORATION}
  <Corporation />
{:else if $entity.type === EntityTypes.MANAGED}
  <Managed />
{:else}
  <MainFormWrapper />
{/if}
