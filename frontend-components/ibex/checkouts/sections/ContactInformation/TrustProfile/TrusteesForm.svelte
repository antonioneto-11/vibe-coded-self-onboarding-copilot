<script lang="ts">
  import {writable} from 'svelte/store';
  import Button from 'Catalyst/components/Button/Button.svelte';
  import ContactInformationForm from 'Components/ibex/checkouts/sections/ContactInformation/Common/ContactInformationForm.svelte';
  import Separator from 'Components/Common/Separator.svelte';
  import {
    maxBeneficialOwners,
    maxTrustees,
  } from 'Utility/investorCheckout/profileTypes';
  import {entity} from 'Store/ibex/checkouts/profileStore';
  import {baseEntity} from 'Store/investorProfile/entityStore';
  import type {BaseEntity} from 'Store/investorProfile/entityStore';
  import CatalystStyleOverwrite from 'Components/InvestorFlow/CatalystStyleOverwrite.svelte';

  const MIN_TRUSTEE_INDEX = 0;

  export let valid: boolean = false;

  let trusteesValid: boolean[] = [];
  let trusteesOpen: boolean[] = [];

  $: if ($trustees && trusteesValid.length < $trustees.length) {
    const diff = $trustees.length - trusteesValid.length;
    trusteesValid = [...trusteesValid, ...Array(diff).fill(false)];
    trusteesOpen = [...trusteesOpen, ...Array(diff).fill(true)];
  }

  $: valid = trusteesValid.length > 0 && trusteesValid.every(v => v);

  $: ({trustees} = $entity);

  const removeTrustee = async (index: number): Promise<void> => {
    if (index <= MIN_TRUSTEE_INDEX || index >= $trustees.length) return;

    trustees.update(value => {
      value.splice(index, 1);
      return value;
    });

    trusteesValid = trusteesValid.filter((_, i) => i !== index);
    trusteesOpen = trusteesOpen.filter((_, i) => i !== index);

    await entity.createProfile();
  };

  const addTrustee = () => {
    if ($trustees.length >= maxTrustees) return;
    trustees.set([...$trustees, writable<BaseEntity>({...baseEntity})]);
  };

  const computeDeleteCallback = (i: number): (() => Promise<void>) => {
    if (i <= MIN_TRUSTEE_INDEX) return undefined;
    return async () => await removeTrustee(i);
  };

  const setDisplayName = (i: number): string => {
    if (i === 0) return 'Signing Trustee';
    return 'Trustees';
  };
</script>

{#each $trustees as trustee, i (i)}
  <Separator />
  <ContactInformationForm
    id="trustee-{i}"
    namePrefix="trustee{i}."
    entityStore={trustee}
    displayName={setDisplayName(i)}
    bind:valid={trusteesValid[i]}
    bind:open={trusteesOpen[i]}
    deleteCallback={computeDeleteCallback(i)}
  />

  {#if i === $trustees.length - 1}
    {#if i < maxBeneficialOwners - 1}
      <CatalystStyleOverwrite>
        <Button
          id="trust-add-trustee"
          label="Add Another Trustee"
          class="w-full mt-2"
          disabled={!trusteesValid[i]}
          type="button"
          on:click={() => addTrustee()}
        />
      </CatalystStyleOverwrite>
    {/if}

    {#if i > MIN_TRUSTEE_INDEX && trusteesOpen[i]}
      <CatalystStyleOverwrite>
        <Button
          id="trust-cancel-trustee"
          label="Cancel"
          class="w-full"
          type="button"
          style="text"
          on:click={() => removeTrustee(i)}
        />
      </CatalystStyleOverwrite>
    {/if}
  {/if}
{/each}
