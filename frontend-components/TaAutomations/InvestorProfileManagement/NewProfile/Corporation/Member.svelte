<script lang="ts">
  import * as yup from 'yup';
  import type {Writable} from 'svelte/store';
  import {createEventDispatcher} from 'svelte';
  import type {BaseEntity} from 'Store/investorProfile/entityStore';
  import {entityMemberSchema} from 'Utility/validations/schemas';
  import {type ComponentProps} from 'svelte';

  import CollapsibleItem from 'Components/TaAutomations/InvestorProfileManagement/Common/CollapsibleItem.svelte';
  import ContactInformation from 'Components/TaAutomations/InvestorProfileManagement/Common/ContactInformation.svelte';
  import type Badge from 'Catalyst/components/Badge/Badge.svelte';

  export let entityStore: Writable<BaseEntity>;
  export let valid: boolean;
  export let dirty: boolean;
  export let cleanDirty: () => void;
  export let validateForm: () => Promise<void>;

  export let canRemove: boolean;
  export let namePrefix: string;
  export let formId: string;
  export let newMemberLabel: string;
  export let badgeLabel: ComponentProps<Badge>['label'];
  export let badgeSemantic: ComponentProps<Badge>['semantic'];

  const dispatch = createEventDispatcher();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const validationSchema: yup.ObjectSchema<any> = yup.object({
    [namePrefix]: entityMemberSchema,
  });

  const removeMember = (): void => {
    dispatch('remove');
  };
</script>

<CollapsibleItem
  name="{$entityStore.firstName} {$entityStore.lastName}"
  {newMemberLabel}
  {badgeLabel}
  {badgeSemantic}
  {canRemove}
  canCollapse={valid}
  onRemove={removeMember}
  removalTitle="Remove member"
  removalDescription="Permanently remove the member and remove access to the company."
  removalConfirmation="This profile will no longer have access to this company. Are you sure you want ot proceed?"
>
  <ContactInformation
    {entityStore}
    {namePrefix}
    {formId}
    schema={validationSchema}
    bind:valid
    bind:dirty
    bind:cleanDirty
    bind:validateForm
  />
</CollapsibleItem>
