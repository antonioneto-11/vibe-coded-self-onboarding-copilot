<script lang="ts">
  import {writable} from 'svelte/store';

  import {maxTrustees} from 'Utility/investorCheckout/profileTypes';

  import {entity} from 'Store/ibex/checkouts/profileStore';
  import {baseEntity} from 'Store/investorProfile/entityStore';
  import {actionButtonsVisible} from 'Store/taAutomations/investorProfileManagement';
  import type {BaseEntity} from 'Store/investorProfile/entityStore';

  import {Button} from 'Catalyst/components/Button';
  import Trustee from 'Components/TaAutomations/InvestorProfileManagement/NewProfile/Trust/Trustee.svelte';

  export let valid: boolean;
  export let dirty: boolean;

  let trusteesValid: boolean[] = [];
  let trusteesDirty: boolean[] = [];
  let trusteeValidators: (() => Promise<void>)[] = [];
  let trusteeDirtyCleaners: (() => void)[] = [];

  export const validateForms = async (): Promise<void> => {
    trusteeValidators.forEach(
      async trusteeValidator => await trusteeValidator()
    );
  };

  export const cleanDirty = () => {
    trusteeDirtyCleaners.forEach(trusteeDirtyCleaner => trusteeDirtyCleaner());
  };

  $: valid = trusteesValid.every(trusteeValid => trusteeValid);
  $: dirty = trusteesDirty.some(trusteeDirty => trusteeDirty);

  $: ({trustees} = $entity);

  const removeTrustee = async (index: number): Promise<void> => {
    $actionButtonsVisible = true;
    trustees.set($trustees.filter((_, i) => index !== i));
    trusteesValid = [...trusteesValid.filter((_, i) => index !== i)];
    trusteesDirty = [...trusteesDirty.filter((_, i) => index !== i)];
    trusteeValidators = [...trusteeValidators.filter((_, i) => index !== i)];
    trusteeDirtyCleaners = [
      ...trusteeDirtyCleaners.filter((_, i) => index !== i),
    ];
  };

  const addTrustee = () => {
    trustees.set([...$trustees, writable<BaseEntity>({...baseEntity})]);
  };
</script>

<div class="flex gap-4 flex-col">
  <div
    class="flex justify-between items-center w-full"
    data-testid="trustees-block"
  >
    <h2 class="font-medium text-[#1d2939] text-base leading-5">Trustees</h2>
    <Button
      data-testid="add-new-trustee-button"
      style="tonal"
      label="Add new trustee"
      leadingIcon="add"
      size="md"
      on:click={() => addTrustee()}
      disabled={!valid || $trustees.length >= maxTrustees}
    />
  </div>

  {#each $trustees as trustee, i (i)}
    <Trustee
      index={i}
      entityStore={trustee}
      bind:valid={trusteesValid[i]}
      bind:validateForm={trusteeValidators[i]}
      bind:dirty={trusteesDirty[i]}
      bind:cleanDirty={trusteeDirtyCleaners[i]}
      {removeTrustee}
    />
  {/each}
</div>
