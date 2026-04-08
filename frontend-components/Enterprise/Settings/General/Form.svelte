<script lang="ts">
  import {onMount} from 'svelte';
  import Field from '../components/Field.svelte';
  import FormFooter from '../components/FormFooter.svelte';
  import {settingsStore} from 'Store/enterprise/setting/settingsStore';
  import type {EnterpriseSettings} from 'Types/Enterprise/settings';
  import {alerts} from 'Store/globalStore';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import FloatingFormActions from 'Catalyst/components/FloatingFormActions/FloatingFormActions.svelte';
  import {newStyleStore} from 'Store/newStyleStore';
  import {editingFormStore} from 'Store/enterpriseStore';

  let formData: EnterpriseSettings = {} as EnterpriseSettings;

  const formId: string = 'general-settings-form';

  const handleSubmit = async () => {
    editingFormStore.set(false);
    try {
      await settingsStore.update(formData);
      alerts.add(
        'success',
        'Enterprise settings updated successfully.',
        true,
        true
      );
    } catch (error) {
      alerts.add('danger', error.message, true, true);
    }
  };

  const setInitialFormState = async () => {
    formData = await settingsStore.get();
  };

  const handleReset = async () => {
    editingFormStore.set(false);
    setInitialFormState();
  };

  onMount(async () => {
    setInitialFormState();
  });
</script>

<form
  on:submit|preventDefault={handleSubmit}
  on:input={() => {
    editingFormStore.set(true);
  }}
  id={formId}
  style="width: 100%;"
  data-testid="general-settings-form"
>
  <div class="form-input">
    <Field
      name="EnterpriseName"
      label="Enterprise Name"
      bind:value={formData.name}
    />
  </div>
  <div class="form-input">
    <Field
      name="EnterprisePhone"
      label="Phone Number"
      bind:value={formData.phone}
    />
  </div>
  <div class="form-input">
    <Field
      name="EnterpriseDomain"
      label="Domain"
      description="Users with an email registered to the following domain will automatically be added to this enterprise."
      bind:value={formData.domain}
      id="domain"
    />
  </div>
  <div class="form-input">
    <Field
      name="EnterpriseBCCEmail"
      label="BCC Email"
      description="All emails to investors will be sent to this email"
      bind:value={formData.bcc_email}
    />
  </div>
  {#if !$newStyleStore}
    <FormFooter on:reset={handleReset} />
  {/if}
</form>

{#if $newStyleStore}
  <CatalystApp>
    {#if $editingFormStore}
      <FloatingFormActions
        class="fixed bottom-6"
        primaryLabel="Save"
        primaryType="submit"
        {formId}
        secondaryAction
        on:secondary-action={() => handleReset()}
        secondaryLabel="Cancel"
      />
    {/if}
  </CatalystApp>
{/if}

<style lang="postcss">
  .form-input {
    margin-bottom: 1.5rem;
  }
</style>
