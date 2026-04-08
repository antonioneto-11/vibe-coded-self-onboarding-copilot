<script lang="ts">
  import {updateGlobalSettings} from 'Utility/deals/settings/UpdateEmailSettings';
  import {alerts} from 'Store/globalStore';
  import FileInput from 'Components/Common/Form/FileInput/FileInput.svelte';
  import NewEmailFileInput from 'Components/deals/settings/Common/NewEmailFileInput.svelte';
  import Form from 'Components/Common/Form/Form.svelte';
  import Input from 'Components/Common/Form/Input.svelte';
  import Button from 'Components/Common/Form/Button.svelte';
  import type {ValidationSchema} from 'Utility/validations/types';
  import {newStyleStore} from 'Store/newStyleStore';

  $: isLoading = false;
  $: hasAuthenticatedDomain = authenticatedDomains?.length > 0;
  const formData: FormData = new FormData();
  export let unifiedNavEnabled: boolean;
  export let companyId: number = null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let settings: {[input_name: string]: any} = {};
  export let authenticatedDomains: Array<string> = [];

  let _fileInput: FileInput;

  newStyleStore.set(unifiedNavEnabled);

  const validationSchema: ValidationSchema = {
    'deal_setting.from_email_address': `optional|email|emailDomain:${authenticatedDomains}|label:[address]`,
  };

  const isObject = (value: string | object | unknown): boolean =>
    typeof value === 'object' && !(value instanceof File || value === null);

  const resetImage = () => {
    settings.remove_emails_header_image = false;
    settings.emails_header_image = null;
    _fileInput.reset();
  };

  const objectToFormData = (data: object, parentKey?: string): void => {
    Object.entries(data).forEach(([key, value]) => {
      const keyWithParent = parentKey ? `${parentKey}[${key}]` : key;

      if (isObject(value)) {
        objectToFormData(value, keyWithParent);
      } else {
        formData.append(keyWithParent, value);
      }
    });
  };

  const onSubmit = async (event: CustomEvent): Promise<void> => {
    isLoading = true;

    if (event?.detail?.isValid) {
      objectToFormData(event?.detail?.data);
      if (unifiedNavEnabled) {
        settings.remove_emails_header_image &&
          formData.append(
            'deal_setting[remove_emails_header_image]',
            settings.remove_emails_header_image
          );
        settings.emails_header_image &&
          formData.append(
            'deal_setting[emails_header_image]',
            settings.emails_header_image
          );
      }
      try {
        const response = await updateGlobalSettings(formData);
        alerts.add('success', response.message, true, true);
        settings = response.settings;
        resetImage();
      } catch (error) {
        alerts.add('danger', error.message, true, true);
      }
    }

    isLoading = false;
  };

  const handleEmailHeaderImageUpdate = (event: CustomEvent): void => {
    const {removed, file} = event.detail;

    if (removed) {
      settings.remove_emails_header_image = 'ok';
      delete settings.emails_header_image;
    } else if (file) {
      settings.emails_header_image = file;
    } else {
      settings.emails_header_image = null;
    }
  };
</script>

<div
  class={$newStyleStore ? 'global-form-container' : 'card text-muted mb-5'}
  class:p-4={$newStyleStore}
>
  <Form on:submit={onSubmit} {validationSchema} groupData>
    <div class="card-body" class:p-0={$newStyleStore}>
      <div class:pb-4={$newStyleStore}>
        <h3
          class={$newStyleStore
            ? 'global-header'
            : 'text-neutral font-weight-bold mb-2'}
        >
          Global
        </h3>
        <p class={$newStyleStore ? 'global-main-text' : 'text-neutral mb-3'}>
          The following settings will be applied to all automatically generated
          emails from DealMaker.
        </p>
      </div>
      <div class:global-content={$newStyleStore}>
        {#if $newStyleStore}
          <div class="global-container">
            <div class="pb-1">
              <label
                class="global-header"
                for="deal_setting.emails_header_image">Header Image</label
              >
              <p class="global-main-text" data-testid="sub-text">
                The header image appears at the top of the emails.
              </p>
            </div>

            <NewEmailFileInput
              id="headerLogo"
              name="deal_setting.emails_header_image"
              placeholderFileName="Header logo"
              previewUrl={settings.emails_header_image_url}
              bind:files={settings.emails_header_image}
              on:update={handleEmailHeaderImageUpdate}
            />
          </div>
        {:else}
          <FileInput
            label="Header Image"
            name="deal_setting.emails_header_image"
            bind:this={_fileInput}
            bind:files={settings.emails_header_image}
            canDelete={settings?.emails_header_image_url?.length}
            toggleName="deal_setting.remove_emails_header_image"
            toggleLabel="Delete current header image"
            previewURL={settings.emails_header_image_url}
            subText="The header image appears at the top of the emails."
          />
        {/if}
      </div>

      <Input
        label="From"
        subText="This will set the name of the sender of the email."
        bind:value={settings.from_email_name}
        type="text"
        name="deal_setting.from_email_name"
        applyUnifiedIssueNavStyles={$newStyleStore}
      />

      <Input
        label="Address"
        subText="Set the address from which your investors will receive and reply to communications."
        bind:value={settings.from_email_address}
        type="email"
        name="deal_setting.from_email_address"
        disabled={!hasAuthenticatedDomain}
        helpText={hasAuthenticatedDomain
          ? ''
          : `You may only set an address from your verified domain. If you would like your investors to receive communications from your email, verify your domain with us <a href='/companies/${companyId}?tab=Settings'>here.`}
        applyUnifiedIssueNavStyles={$newStyleStore}
      />
    </div>

    <div
      class={$newStyleStore
        ? 'text-right  global-card-footer'
        : 'card-footer text-right'}
    >
      <Button
        label="Save"
        class={$newStyleStore ? 'global-button' : 'btn-primary'}
        id="globalEmailSubmit"
        {isLoading}
      />
    </div>
  </Form>
</div>

<style lang="postcss">
  .global-form-container {
    border-radius: 1rem;
    border: 1px solid #eaecf0;
    margin-bottom: 1.5rem !important;

    & .global-header {
      color: #354764;
      font-size: 1rem;
      font-weight: 500;
      line-height: 1.75rem;
      margin: 0;
    }

    & .global-main-text {
      font-size: 0.875rem;
      font-weight: 400;
      line-height: 1.25rem;
      text-align: left;
      color: #667085;
      padding: 0;
      margin: 0;
    }

    & .global-content {
      align-items: flex-start;
      display: flex;
      gap: 1rem;
      padding-bottom: 1rem;
      flex: 1;
    }

    & .global-card-footer {
      padding-top: 1rem;
      border-top: none !important;
      display: flex;
      justify-content: flex-end;
    }

    & .global-container {
      gap: 0.5rem;
      display: flex;
    }

    & :global(.global-button) {
      height: auto;
      padding: 0.625rem 1.25rem;
      color: var(--white, #fff);
      text-align: center;
      font-size: 0.875rem;
      font-weight: 500;
      line-height: 1.25rem;
      border-radius: 999px;
      background-color: #29a197 !important;
      box-shadow: none !important;
      border: none !important;

      &:hover {
        background-color: #15938a !important;
      }

      &:active {
        border: none !important;
        background-color: #00857c !important;
      }

      &:active:focus {
        border: none !important;
        box-shadow: 0 0 0 0.2rem rgba(41, 163, 155, 0.25) !important;
      }
    }
  }
</style>
