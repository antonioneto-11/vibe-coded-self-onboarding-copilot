<script lang="ts">
  import * as yup from 'yup';

  import type {Writable} from 'svelte/store';
  import type {BaseEntity} from 'Store/investorProfile/entityStore';

  import {entityMemberSchema} from 'Utility/validations/schemas';

  import CollapsibleItem from 'Components/TaAutomations/InvestorProfileManagement/Common/CollapsibleItem.svelte';
  import ContactInformation from 'Components/TaAutomations/InvestorProfileManagement/Common/ContactInformation.svelte';

  export let index: number;
  export let entityStore: Writable<BaseEntity>;
  export let valid: boolean;
  export let dirty: boolean;
  export let validateForm: () => Promise<void>;
  export let removeTrustee: Function;
  export let cleanDirty: () => void;

  const namePrefix = `trustee${index}`;

  const isSigningTrustee = index === 0;
  const newTrusteeLabel = isSigningTrustee ? 'Signing Trustee' : 'New Trustee';
  const badgeLabel = isSigningTrustee ? 'Signing Trustee' : 'Trustee';
  const badgeSemantic = isSigningTrustee ? 'brand' : 'neutral';

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const validationSchema: yup.ObjectSchema<any> = yup.object({
    [namePrefix]: entityMemberSchema,
  });
</script>

<CollapsibleItem
  name="{$entityStore.firstName} {$entityStore.lastName}"
  newMemberLabel={newTrusteeLabel}
  {badgeLabel}
  {badgeSemantic}
  canCollapse={valid}
  canRemove={!isSigningTrustee}
  onRemove={() => removeTrustee(index)}
  removalTitle="Remove trustee"
  removalDescription="Permanently remove the trustee and remove access to the trust."
  removalConfirmation="This profile will no longer have access to this trust. Are you sure you want to proceed?"
  dataTestId="trustee-{index}"
>
  <ContactInformation
    {entityStore}
    {namePrefix}
    formId="trustee-{index}"
    schema={validationSchema}
    bind:valid
    bind:validateForm
    bind:dirty
    bind:cleanDirty
  />
</CollapsibleItem>
