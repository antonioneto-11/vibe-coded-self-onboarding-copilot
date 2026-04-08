<script lang="ts">
  import {writable} from 'svelte/store';
  import {maxBeneficialOwners} from 'Utility/investorCheckout/profileTypes';
  import {baseEntity} from 'Store/investorProfile/entityStore';
  import type {BaseEntity} from 'Store/investorProfile/entityStore';
  import {entity} from 'Store/ibex/checkouts/profileStore';
  import {actionButtonsVisible} from 'Store/taAutomations/investorProfileManagement';

  import {Button} from 'Catalyst/components/Button';
  import Member from 'Components/TaAutomations/InvestorProfileManagement/NewProfile/Corporation/Member.svelte';

  export let valid: boolean = false;
  export let dirty: boolean = false;

  let signingOfficerValid: boolean = false;
  let beneficialOwnersValid: boolean[] = [false];

  let signingOfficerDirty: boolean = false;
  let beneficialOwnersDirty: boolean[] = [false];

  let signingOfficerDirtyCleaner: () => void = () => {};
  let beneficialOwnersDirtyCleaners: (() => void)[] = [];

  let signingOfficerValidator: () => Promise<void> = async () => {};
  let beneficialOwnersValidators: (() => Promise<void>)[] = [];

  $: valid = signingOfficerValid && beneficialOwnersValid.every(v => v);
  $: dirty = signingOfficerDirty || beneficialOwnersDirty.some(v => v);

  export const cleanDirty = () => {
    signingOfficerDirtyCleaner();
    beneficialOwnersDirtyCleaners.forEach(beneficialOwnerDirtyCleaner =>
      beneficialOwnerDirtyCleaner()
    );
  };

  export const validateForms = async () => {
    await signingOfficerValidator();
    beneficialOwnersValidators.forEach(
      async beneficialOwnerValidator => await beneficialOwnerValidator()
    );
  };

  $: ({beneficialOwners} = $entity);
  $: ({signingOfficer} = $entity);

  const removeMember = async (index: number): Promise<void> => {
    $actionButtonsVisible = true;

    beneficialOwners.set($beneficialOwners.filter((_, i) => index !== i));

    beneficialOwnersValid = [
      ...beneficialOwnersValid.filter((_, i) => index !== i),
    ];
    beneficialOwnersDirty = [
      ...beneficialOwnersDirty.filter((_, i) => index !== i),
    ];
    beneficialOwnersDirtyCleaners = [
      ...beneficialOwnersDirtyCleaners.filter((_, i) => index !== i),
    ];
    beneficialOwnersValidators = [
      ...beneficialOwnersValidators.filter((_, i) => index !== i),
    ];
  };

  const addBeneficiaryOwner = () => {
    beneficialOwners.set([
      ...$beneficialOwners,
      writable<BaseEntity>({...baseEntity}),
    ]);
  };
</script>

<div
  class="flex justify-between items-center w-full"
  data-testid="members-section"
>
  <h2 class="font-medium text-[#1d2939] text-base leading-5">Members</h2>
  <Button
    style="tonal"
    label="Add new member"
    leadingIcon="add"
    size="md"
    data-testid="add-member-button"
    on:click={() => addBeneficiaryOwner()}
    disabled={!valid || $beneficialOwners.length >= maxBeneficialOwners}
  />
</div>

<Member
  entityStore={signingOfficer}
  bind:valid={signingOfficerValid}
  bind:dirty={signingOfficerDirty}
  canRemove={false}
  namePrefix="signingOfficer"
  formId="signing-officer"
  newMemberLabel="Signing Officer"
  badgeLabel="Signing Officer"
  badgeSemantic="brand"
  bind:cleanDirty={signingOfficerDirtyCleaner}
  bind:validateForm={signingOfficerValidator}
/>

{#each $beneficialOwners as beneficialOwner, i (i)}
  <Member
    entityStore={beneficialOwner}
    canRemove={$beneficialOwners.length > 1}
    on:remove={() => removeMember(i)}
    namePrefix="beneficialOwner{i}"
    formId="beneficial-owner-{i}"
    newMemberLabel="New Beneficial Owner"
    badgeLabel="Beneficial Owner"
    badgeSemantic="neutral"
    bind:valid={beneficialOwnersValid[i]}
    bind:dirty={beneficialOwnersDirty[i]}
    bind:cleanDirty={beneficialOwnersDirtyCleaners[i]}
    bind:validateForm={beneficialOwnersValidators[i]}
  />
{/each}
