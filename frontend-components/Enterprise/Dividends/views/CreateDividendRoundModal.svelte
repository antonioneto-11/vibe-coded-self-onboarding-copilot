<script lang="ts">
  import * as yup from 'yup';
  import {Modal} from 'Catalyst/components/Modal';
  import {Button} from 'Catalyst/components/Button';
  import {TextInput} from 'Catalyst/components/TextInput';
  import {TextArea} from 'Catalyst/components/TextArea';
  import {SelectInput} from 'Catalyst/components/SelectInput';
  import {DateInput} from 'Catalyst/components/DateInput';
  import {FormControl} from 'Catalyst/components/FormControl';
  import Form from 'Components/Common/FormManager/Form.svelte';
  import ValidationMessage from 'Components/Common/FormManager/ValidationMessage.svelte';
  import {createDividendRound} from 'Utility/enterprises/dividends/api';
  import {alertStore} from 'Store/LocalAlertStore';
  import {setMutation} from 'Utility/query';
  import type {
    CreateRoundParams,
    DividendRound,
  } from 'Utility/enterprises/dividends/types';
  import type {Writable} from 'svelte/store';

  export let open = false;
  export let companyId: number;
  export let companyName: string;
  export let onClose: () => void = () => {};
  export let onCreated: () => void = () => {};

  interface FormData {
    title: string;
    description: string;
  }

  let valid = false;
  let dataStore: Writable<FormData>;
  let errorList: Writable<Record<string, string>>;

  const schema = yup.object({
    title: yup.string().trim().label('Title').required(),
    description: yup.string().label('Description'),
  });

  let selectedCurrency: {value: string; label: string} | null = {
    value: 'usd',
    label: 'USD',
  };
  let paymentDate = '';

  const currencyOptions = [
    {value: 'usd', label: 'USD'},
    {value: 'cad', label: 'CAD'},
  ];

  const createRoundMutation = setMutation<
    DividendRound,
    Error,
    CreateRoundParams
  >(['dividendRounds'], params => createDividendRound(companyId, params));

  $: canSubmit = valid && !!selectedCurrency && !$createRoundMutation.isPending;

  const handleClose = () => {
    resetForm();
    open = false;
    onClose();
  };

  const resetForm = () => {
    if (dataStore) {
      dataStore.set({title: '', description: ''});
    }
    selectedCurrency = {value: 'usd', label: 'USD'};
    paymentDate = '';
  };

  const handleSubmit = () => {
    if (!canSubmit || !$dataStore || !selectedCurrency) return;

    $createRoundMutation.mutate(
      {
        title: $dataStore.title.trim(),
        currency: selectedCurrency.value,
        description: $dataStore.description?.trim() || undefined,
        payment_date: paymentDate || undefined,
      },
      {
        onSuccess: () => {
          alertStore.setAlert({
            type: 'success',
            message: 'Dividend round created successfully.',
          });
          resetForm();
          onCreated();
        },
        onError: error => {
          alertStore.setError(
            error instanceof Error
              ? error
              : new Error('Failed to create dividend round.')
          );
        },
      }
    );
  };
</script>

<Modal bind:open title="New Dividend Round" size="md" on:close={handleClose}>
  <div slot="body">
    <Form
      id="create-dividend-round"
      {schema}
      initialValues={{title: '', description: ''}}
      bind:valid
      bind:dataStore
      bind:errorList
      on:submit={handleSubmit}
      class="flex flex-col gap-5 px-6 pb-6 pt-2"
    >
      <div class="flex items-center gap-2 py-3 px-4 bg-neutral-50 rounded-lg">
        <span class="text-sm text-neutral-500">Company:</span>
        <span class="text-sm font-semibold text-neutral-900">
          {companyName}
        </span>
      </div>

      <FormControl forName="title">
        <TextInput
          id="title"
          name="title"
          label="Title"
          placeholder="e.g. Q1 2026 Dividend"
          value={$dataStore?.title}
          invalid={!!$errorList?.['title']}
          inputTestId="round-title-input"
        />
        <ValidationMessage name="title" />
      </FormControl>

      <FormControl forName="currency">
        <SelectInput
          id="currency"
          name="currency"
          labelText="Currency"
          placeholder="Select currency"
          options={currencyOptions}
          bind:value={selectedCurrency}
          data-testid="round-currency-select"
        />
      </FormControl>

      <FormControl forName="description">
        <TextArea
          id="description"
          name="description"
          label="Description"
          placeholder="Optional description for this dividend round"
          value={$dataStore?.description}
          data-testid="round-description-input"
        />
      </FormControl>

      <FormControl forName="payment_date">
        <DateInput
          id="payment_date"
          labelText="Payment Date"
          value={paymentDate}
          on:change={e => (paymentDate = e.detail.date)}
          data-testid="round-payment-date-input"
        />
      </FormControl>
    </Form>
  </div>

  <div slot="footer">
    <Button
      label="Cancel"
      style="outlined"
      semantic="neutral"
      size="md"
      disabled={$createRoundMutation.isPending}
      on:click={handleClose}
    />
    <Button
      label={$createRoundMutation.isPending ? 'Creating...' : 'Create Round'}
      size="md"
      disabled={!canSubmit}
      on:click={handleSubmit}
      data-testid="round-submit-btn"
    />
  </div>
</Modal>
