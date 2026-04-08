<script lang="ts">
  import {writable} from 'svelte/store';

  import type {BaseEntity} from 'Store/investorProfile/entityStore';

  import {baseEntity} from 'Store/investorProfile/entityStore';
  import {entity} from 'Store/ibex/checkouts/profileStore';

  import {maxBeneficialOwners} from 'Utility/investorCheckout/profileTypes';

  import Button from 'Catalyst/components/Button/Button.svelte';
  import CatalystStyleOverwrite from 'Components/InvestorFlow/CatalystStyleOverwrite.svelte';
  import ContactInformationForm from 'Components/ibex/checkouts/sections/ContactInformation/Common/ContactInformationForm.svelte';
  import Separator from 'Components/Common/Separator.svelte';

  export let valid: boolean = false;

  let beneficialOwnersValid: boolean[] = [];
  let beneficialOwnersOpen: boolean[] = [];

  $: if (
    $beneficialOwners &&
    beneficialOwnersValid.length < $beneficialOwners.length
  ) {
    const diff = $beneficialOwners.length - beneficialOwnersValid.length;
    beneficialOwnersValid = [
      ...beneficialOwnersValid,
      ...Array(diff).fill(false),
    ];
    beneficialOwnersOpen = [...beneficialOwnersOpen, ...Array(diff).fill(true)];
  }

  $: valid =
    beneficialOwnersValid.length > 0 && beneficialOwnersValid.every(v => v);

  $: ({beneficialOwners} = $entity);

  const removeBeneficialOwner = async (index: number): Promise<void> => {
    if (index === 0 || index >= $beneficialOwners.length) return;

    beneficialOwners.update(value => {
      value.splice(index, 1);
      return value;
    });

    beneficialOwnersValid = beneficialOwnersValid.filter((_, i) => i !== index);
    beneficialOwnersOpen = beneficialOwnersOpen.filter((_, i) => i !== index);

    await entity.createProfile();
  };

  const addBeneficialOwner = () => {
    if ($beneficialOwners.length >= maxBeneficialOwners) return;
    beneficialOwners.set([
      ...$beneficialOwners,
      writable<BaseEntity>({...baseEntity}),
    ]);
  };

  const computeDeleteCallback = (i: number): (() => Promise<void>) => {
    if (i === 0) return undefined;
    return async () => await removeBeneficialOwner(i);
  };
</script>

{#each $beneficialOwners as beneficialOwner, i (i)}
  <Separator />

  <ContactInformationForm
    id="beneficial-owner-{i}"
    namePrefix="beneficialOwner{i}."
    entityStore={beneficialOwner}
    displayName="Beneficial Owner"
    bind:valid={beneficialOwnersValid[i]}
    bind:open={beneficialOwnersOpen[i]}
    deleteCallback={computeDeleteCallback(i)}
  />

  {#if i === $beneficialOwners.length - 1}
    {#if i < maxBeneficialOwners - 1}
      <CatalystStyleOverwrite>
        <Button
          id="corporation-add-beneficial"
          label="Add Another Beneficial Owner"
          class="w-full mt-2"
          disabled={!beneficialOwnersValid[i]}
          type="button"
          on:click={() => addBeneficialOwner()}
        />
      </CatalystStyleOverwrite>
    {/if}

    {#if i > 0 && beneficialOwnersOpen[i]}
      <CatalystStyleOverwrite>
        <Button
          id="corporation-cancel-beneficial"
          label="Cancel"
          class="w-full"
          type="button"
          style="text"
          on:click={() => removeBeneficialOwner(i)}
        />
      </CatalystStyleOverwrite>
    {/if}
  {/if}
{/each}
