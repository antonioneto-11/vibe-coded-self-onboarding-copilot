<script lang="ts">
  import * as yup from 'yup';
  import {TextInput} from 'Catalyst/components/TextInput';
  import {Button} from 'Catalyst/components/Button';
  import Form from 'Components/Common/FormManager/Form.svelte';
  import ValidationMessage from 'Components/Common/FormManager/ValidationMessage.svelte';
  import {
    createInvestor,
    type InviteInvestorParams,
    type InviteInvestorResponse,
  } from 'Utility/deals/investors/api';
  import {alertStore} from 'Store/LocalAlertStore';
  import {setMutation} from 'Utility/query';
  import InviteLinkButton from './InviteLinkButton.svelte';
  import type {Writable} from 'svelte/store';

  export let dealId: number;
  export let onSuccess: (() => void) | undefined = undefined;

  interface FormData {
    email: string;
    firstName: string;
    lastName: string;
  }

  let valid = false;
  let dataStore: Writable<FormData>;
  let errorList: Writable<Record<string, string>>;

  const schema = yup.object({
    email: yup
      .string()
      .email('Please enter a valid email')
      .label('Email')
      .required(),
    firstName: yup.string().label('First name'),
    lastName: yup.string().label('Last name'),
  });

  const createInvestorMutation = setMutation<
    InviteInvestorResponse,
    Error,
    InviteInvestorParams
  >(['investors', dealId], params => createInvestor(dealId, params));

  $: canSubmit = valid && !$createInvestorMutation.isPending;

  const handleSubmit = () => {
    if (!canSubmit || !$dataStore) return;

    const submittedEmail = $dataStore.email;

    $createInvestorMutation.mutate(
      {
        email: $dataStore.email,
        first_name: $dataStore.firstName || undefined,
        last_name: $dataStore.lastName || undefined,
        state: 'draft',
      },
      {
        onSuccess: () => {
          alertStore.setAlert({
            type: 'success',
            message: `Investor ${submittedEmail} has been added successfully.`,
          });
          resetForm();
          onSuccess?.();
        },
        onError: error => {
          alertStore.setError(
            error instanceof Error ? error : new Error('Failed to add investor')
          );
        },
      }
    );
  };

  const resetForm = () => {
    if (dataStore) {
      dataStore.set({email: '', firstName: '', lastName: ''});
    }
  };
</script>

<Form
  id="invite-by-email-form"
  {schema}
  bind:valid
  bind:dataStore
  bind:errorList
  on:submit={handleSubmit}
  class="flex flex-col"
>
  <div class="p-6 gap-6 flex flex-col">
    <div>
      <TextInput
        type="text"
        name="email"
        label="Investor's email address"
        value={$dataStore?.email}
        invalid={!!$errorList?.['email']}
        inputTestId="invite-email-input"
      />
      <ValidationMessage name="email" />
    </div>

    <div class="grid grid-cols-2 gap-4">
      <TextInput
        name="firstName"
        label="First name (optional)"
        value={$dataStore?.firstName}
        inputTestId="invite-first-name-input"
      />
      <TextInput
        name="lastName"
        label="Last name (optional)"
        value={$dataStore?.lastName}
        inputTestId="invite-last-name-input"
      />
    </div>
  </div>

  <div
    class="flex justify-end gap-4 p-6 border-t border-[--modal-slots-divider-bg-color]"
  >
    <InviteLinkButton {dealId} />
    <Button
      label="Invite investor"
      style="filled"
      type="submit"
      disabled={!canSubmit}
      data-testid="invite-submit-button"
    />
  </div>
</Form>
